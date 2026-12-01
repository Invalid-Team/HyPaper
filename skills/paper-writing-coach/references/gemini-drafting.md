# Gemini Drafting and Fallback

## When to Use Gemini

Prefer Gemini `chat` when the user explicitly asks for paper prose, including a paragraph, abstract, section, or full draft, unless they specify a different model or restrict external sharing. An outline, writing advice, proofreading feedback, or reviewer comments alone do not trigger it. Share only the evidence summary and verified references needed for the current draft. Keep confidential or restricted material out of Gemini and relay requests. If permitted material is insufficient, draft with the current model using the originals.

## Prepare and Run

1. Create a UTF-8 prompt file with the section, language, format, paragraph goals, verified claims and evidence, and allowed references with their scope. Distinguish observed results, preliminary observations, and plans. Ask for manuscript prose only, using the supplied facts. Unsupported numbers, references, mechanisms, and method details should be narrowed or omitted.
2. Resolve `../../script/gemini.mjs` from the directory containing this skill's `SKILL.md`. Use Node.js 22 or later. If `GEMINI_BASE_URL` is unset or points to the Google Gemini API origin, use `GEMINI_API_KEY`. For a configured alternate destination, use `GEMINI_RELAY_API_KEY`. Check only whether a key exists and keep it out of prompts, arguments, and logs. If the selected destination's key is missing, fall back instead of changing destinations. Relays must support native Gemini `generateContent`.
3. Run the example from the workspace root or use the resolved script path. Replace `./draft-brief.md` with the actual temporary file. Omit `--session` by default so the manuscript and chat history are not saved in a session file or resent in future calls. Draft a full paper section by section if useful, sending section-specific evidence and shared conventions for terminology, claims, and citations.

```sh
node script/gemini.mjs chat --prompt-file ./draft-brief.md
```

## Verify and Deliver

On exit code zero, parse `text` from stdout JSON. Check the draft's numbers, comparisons, citations, and scope against the evidence before editing and delivering it. If a citation needs verification, use search tools to check the original source.

If a key or Node is missing, the request fails, the output cannot be parsed, or the prose is absent or too incomplete to repair reliably, continue with the current model using the verified material. Keep already checked sections and rewrite only affected portions. Briefly report whether Gemini was used or why the workflow fell back. List missing evidence separately, as in the standard drafting workflow.
