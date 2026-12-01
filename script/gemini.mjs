import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const googleBaseUrl = 'https://generativelanguage.googleapis.com';
const defaults = {
  chat: { model: 'gemini-3.8-flash', version: 'v1beta' },
  search: { model: 'gemini-3.8-flash', version: 'v1beta' },
  image: { model: 'gemini-nano-banana-2.1', version: 'v1' },
};

const inputTypes = new Map([
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.webp', 'image/webp'],
]);
const outputExtensions = new Map([
  ['image/png', '.png'],
  ['image/jpeg', '.jpg'],
  ['image/webp', '.webp'],
]);

const usage = `Usage:
  node script/gemini.mjs chat --prompt <text> [--session <file>] [--system-file <file>]
  node script/gemini.mjs search --prompt <query> [--model <id>] [--api-version <version>]
  node script/gemini.mjs image --prompt <text> --out <path> [--input <image>]...

Use --prompt-file <path> in place of --prompt to read a UTF-8 file.
All commands accept --model and --api-version (v1 or v1beta).
For image, --out accepts a file stem or image filename. The API response determines the extension.

For Google, set GEMINI_API_KEY. For a Gemini-compatible relay, set GEMINI_RELAY_API_KEY.
--base-url <url> overrides GEMINI_BASE_URL.
--relay-auth <mode> overrides GEMINI_RELAY_AUTH (x-goog-api-key or bearer).
Success yields one JSON object on stdout.
`;

async function readImage(path) {
  const mimeType = inputTypes.get(extname(path).toLowerCase());
  if (!mimeType) throw new Error(`Unsupported input image format: ${path} (use PNG, JPEG, or WebP)`);

  const data = await readFile(path);
  if (data.length === 0) throw new Error(`Input image is empty: ${path}`);
  return { inlineData: { mimeType, data: data.toString('base64') } };
}

function requestTarget({ baseUrl, relayAuth, version, defaultVersion, model }) {
  let url;
  try {
    url = new URL(baseUrl);
  } catch {
    throw new Error('Provide an absolute HTTP or HTTPS URL for --base-url or GEMINI_BASE_URL.');
  }
  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error('The Gemini base URL must use HTTP or HTTPS.');
  }
  if (url.username || url.password || url.href.includes('?') || url.href.includes('#')) {
    throw new Error('Use a Gemini base URL without credentials, a query, or a fragment.');
  }

  const path = url.pathname.replace(/\/+$/, '');
  const versionSuffix = path.match(/\/(v1beta|v1)$/);
  const apiVersion = version ?? versionSuffix?.[1] ?? defaultVersion;
  const prefix = versionSuffix ? path.slice(0, versionSuffix.index) : path;
  url.pathname = `${prefix}/${apiVersion}/models/${model}:generateContent`;

  const isRelay = url.origin !== googleBaseUrl;
  const keyName = isRelay ? 'GEMINI_RELAY_API_KEY' : 'GEMINI_API_KEY';
  const apiKey = process.env[keyName]?.trim();
  if (!apiKey) throw new Error(`Set the ${keyName} environment variable.`);

  const auth = isRelay ? relayAuth : 'x-goog-api-key';
  if (auth === 'bearer') {
    return { url: url.href, authHeader: { authorization: `Bearer ${apiKey}` } };
  }
  if (auth === 'x-goog-api-key') {
    return { url: url.href, authHeader: { 'x-goog-api-key': apiKey } };
  }
  throw new Error('--relay-auth or GEMINI_RELAY_AUTH must be x-goog-api-key or bearer.');
}

async function generateContent({ url, authHeader, body }) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...authHeader },
    body: JSON.stringify(body),
    redirect: 'error',
    signal: AbortSignal.timeout(180_000),
  });
  const result = await response.json().catch((error) => {
    if (response.ok || !(error instanceof SyntaxError)) throw error;
    return null;
  });
  if (!response.ok) {
    const message = result?.error?.message ?? (response.statusText || 'Request failed');
    throw new Error(`Gemini API HTTP ${response.status}: ${message}`);
  }

  const candidate = result.candidates?.[0];
  const parts = (candidate?.content?.parts ?? []).filter((part) => !part.thought);
  const reason = result.promptFeedback?.blockReason ?? candidate?.finishReason;
  return { parts, reason, grounding: candidate?.groundingMetadata };
}

function searchResult({ parts, reason, grounding }) {
  const answer = parts.map((part) => part.text ?? '').join('');
  if (!answer.trim()) {
    throw new Error(`Gemini returned no search answer${reason ? ` (${reason})` : ''}.`);
  }

  const sources = [];
  for (const [index, chunk] of (grounding?.groundingChunks ?? []).entries()) {
    if (chunk.web?.uri) sources.push({ ...chunk.web, index });
  }
  if (sources.length === 0) {
    throw new Error('Gemini returned no Google Search sources. Try a query that asks for specific, verifiable web sources.');
  }

  return {
    answer,
    sources,
    citations: grounding.groundingSupports ?? [],
    searchQueries: grounding.webSearchQueries ?? [],
    searchEntryPoint: grounding.searchEntryPoint ?? null,
  };
}

async function writeAtomic(path, data, mode = 0o666) {
  const temporaryPath = join(dirname(path), `.${randomUUID()}.tmp`);
  await writeFile(temporaryPath, data, { flag: 'wx', mode }).catch(async (error) => {
    if (error.code !== 'EEXIST') await rm(temporaryPath, { force: true }).catch(() => {});
    throw error;
  });
  try {
    await rename(temporaryPath, path);
  } catch (error) {
    await rm(temporaryPath, { force: true }).catch(() => {});
    throw error;
  }
}

async function saveImage(out, image) {
  const extension = outputExtensions.get(image.mimeType);
  if (!extension) throw new Error(`Unsupported output image MIME type: ${image.mimeType}`);

  const requestedPath = resolve(out);
  const suffix = extname(requestedPath);
  const requestedType = inputTypes.get(suffix.toLowerCase());
  let outputPath = requestedPath;
  if (requestedType !== image.mimeType) {
    const stem = requestedType ? requestedPath.slice(0, -suffix.length) : requestedPath;
    outputPath = stem + extension;
  }

  const data = Buffer.from(image.data, 'base64');
  if (data.length === 0) throw new Error('Gemini returned an empty image.');
  await mkdir(dirname(outputPath), { recursive: true });
  await writeAtomic(outputPath, data);
  return outputPath;
}

async function readSession(path) {
  let session;
  try {
    session = JSON.parse(await readFile(path, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return { contents: [] };
    if (error instanceof SyntaxError) throw new Error(`Invalid JSON in chat session: ${path}`);
    throw error;
  }
  const contents = session?.contents;
  const hasValidTurns = Array.isArray(contents) && contents.length % 2 === 0 && contents.every(
    (turn, index) => turn?.role === (index % 2 === 0 ? 'user' : 'model') &&
      Array.isArray(turn.parts) && turn.parts.length > 0 && turn.parts.every(
        (part) => typeof part?.text === 'string' || typeof part?.thoughtSignature === 'string',
      ),
  );
  if (!hasValidTurns || (session.system !== undefined && typeof session.system !== 'string')) {
    throw new Error(`Invalid chat session format: ${path}`);
  }
  return session;
}

async function chat({ target, prompt, sessionPath, systemPath }) {
  const systemOverride = systemPath === undefined ? undefined : await readFile(systemPath, 'utf8');
  if (systemOverride !== undefined && !systemOverride.trim()) {
    throw new Error('The system instruction file is empty.');
  }

  const session = sessionPath === undefined ? undefined : resolve(sessionPath);
  const lock = session === undefined ? undefined : `${session}.lock`;
  if (lock) {
    await mkdir(dirname(session), { recursive: true });
    try {
      await writeFile(lock, '', { flag: 'wx' });
    } catch (error) {
      if (error.code === 'EEXIST') throw new Error(`Chat session is locked: ${session}`);
      throw error;
    }
  }

  try {
    const history = session === undefined ? { contents: [] } : await readSession(session);
    const system = systemOverride ?? history.system;
    const contents = [...history.contents, { role: 'user', parts: [{ text: prompt }] }];
    const body = { contents };
    if (system !== undefined) body.systemInstruction = { parts: [{ text: system }] };

    const { parts, reason } = await generateContent({ ...target, body });
    const reply = parts.filter((part) => typeof part.text === 'string' || typeof part.thoughtSignature === 'string');
    const text = reply.map((part) => part.text ?? '').join('');
    if (!text.trim()) throw new Error(`Gemini returned no chat reply${reason ? ` (${reason})` : ''}.`);

    if (session !== undefined) {
      contents.push({ role: 'model', parts: reply });
      await writeAtomic(session, `${JSON.stringify({ contents, system }, null, 2)}\n`, 0o600);
    }
    return { text, session, finishReason: reason };
  } finally {
    if (lock) await rm(lock, { force: true });
  }
}

async function main() {
  const [command, ...args] = process.argv.slice(2);
  if (command === undefined || command === '--help' || command === '-h') {
    process.stdout.write(usage);
    return;
  }
  if (!Object.hasOwn(defaults, command)) {
    throw new Error(`Unknown command: ${command}. Run with --help for usage.`);
  }

  const options = {
    help: { type: 'boolean', short: 'h' },
    prompt: { type: 'string' },
    'prompt-file': { type: 'string' },
    model: { type: 'string', default: defaults[command].model },
    'api-version': { type: 'string' },
    'base-url': { type: 'string' },
    'relay-auth': { type: 'string' },
  };
  if (command === 'image') {
    options.input = { type: 'string', multiple: true, default: [] };
    options.out = { type: 'string' };
  }
  if (command === 'chat') {
    options.session = { type: 'string' };
    options['system-file'] = { type: 'string' };
  }
  const { values } = parseArgs({ args, options });
  if (values.help) {
    process.stdout.write(usage);
    return;
  }

  const promptFile = values['prompt-file'];
  if ((values.prompt === undefined) === (promptFile === undefined)) {
    throw new Error('Provide exactly one of --prompt or --prompt-file.');
  }
  const prompt = promptFile === undefined ? values.prompt : await readFile(promptFile, 'utf8');
  if (!prompt.trim()) throw new Error('The prompt is empty.');

  const model = values.model.trim().replace(/^models\//, '');
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(model)) throw new Error('Invalid Gemini model ID.');
  const version = values['api-version'];
  if (version !== undefined && version !== 'v1' && version !== 'v1beta') {
    throw new Error('--api-version must be v1 or v1beta.');
  }
  if (command === 'image' && !values.out?.trim()) throw new Error('Image mode requires --out <path>.');
  if (values.session !== undefined && !values.session.trim()) throw new Error('--session requires a file path.');

  const target = requestTarget({
    baseUrl: values['base-url'] ?? (process.env.GEMINI_BASE_URL?.trim() || googleBaseUrl),
    relayAuth: values['relay-auth'] ?? (process.env.GEMINI_RELAY_AUTH?.trim() || 'x-goog-api-key'),
    version,
    defaultVersion: defaults[command].version,
    model,
  });

  if (command === 'chat') {
    const result = await chat({ target, prompt, sessionPath: values.session, systemPath: values['system-file'] });
    console.log(JSON.stringify({ model, ...result }));
    return;
  }

  const requestParts = [{ text: prompt }];
  const body = { contents: [{ role: 'user', parts: requestParts }] };
  if (command === 'image') {
    requestParts.push(...await Promise.all(values.input.map(readImage)));
    body.generationConfig = { responseModalities: ['IMAGE'] };
  } else {
    body.tools = [{ google_search: {} }];
  }

  const result = await generateContent({ ...target, body });
  if (command === 'search') {
    console.log(JSON.stringify({ model, ...searchResult(result) }));
    return;
  }

  const image = result.parts.find((part) => part.inlineData?.data)?.inlineData;
  if (!image) {
    const detail = result.reason ? ` (${result.reason})` : '';
    throw new Error(`Gemini returned no image${detail}.`);
  }
  const path = await saveImage(values.out, image);
  console.log(JSON.stringify({ model, path, mimeType: image.mimeType }));
}

main().catch((error) => {
  const keys = [process.env.GEMINI_API_KEY?.trim(), process.env.GEMINI_RELAY_API_KEY?.trim()]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  const message = keys.reduce((message, key) => message.replaceAll(key, '[redacted]'), error.message);
  console.error(`gemini: ${message}`);
  process.exitCode = 1;
});
