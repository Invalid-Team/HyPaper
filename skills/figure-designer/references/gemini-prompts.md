# Gemini Image Prompts

## Set the Content Before Choosing the Layout

Build the prompt around one objective, a layout, exact labels, and a list of connections. Take terms and relationships from the introduction, methods, or experimental material. Mark examples that are not observed as illustrative. Send only what Gemini needs for the figure and honor any sharing restrictions. For English artwork, provide only English labels. Specify one font family, the intended column width, aspect ratio, and a minimum legibility target. Use the actual image file to determine its output dimensions.

| Main point | Layout |
| --- | --- |
| Where the baseline fails and where the new method intervenes on the same input | Use aligned panels with the same input and annotation rules. Mark the real difference with shapes, short labels, or outlines. |
| How an object or capability changes across stages | Use a horizontal sequence with capabilities or outputs above and inputs or changing factors below. Use arrows only for an actual order. Avoid implying time intervals with evenly spaced qualitative stages. |
| How inputs become outputs | Draw the key stages from left to right and label what moves between them. Separate training and inference, or offline and online stages, when useful. |
| How parallel approaches produce artifacts that later stages use and feed back | Put lanes on the left, artifacts in the center, usage and gains on the right, and real feedback along the bottom. Include only documented connections. |

## Fill-In Prompt

Replace the parenthetical text with confirmed information and put the completed prompt in a UTF-8 file. Choose either the timeline or the four-panel feedback layout when it fits the figure.

```text
Draw a concept sketch for a research paper. The reader should understand (one sentence stating the main relationship).
Canvas: (single-column or full-width, with the target aspect ratio). Use a white background, flat shapes, and grid alignment.
Labels: (language and font). Use the exact labels listed below. Add no unlisted titles, numerical values, or conclusions.
Layout: (panel positions, exact labels, and icons). Keep each recurring object's shape and color consistent.
Connections: (source label, destination label, and what the arrow carries). Specify the feedback direction where needed.
Emphasis: (the change to highlight, using a short label or symbol as well as color).
Keep labels readable at the intended column width. Use consistent line weights, adequate spacing, and distinctions that survive grayscale.
Add no unlisted components, connections, backgrounds, shadows, decorative text, or measured data. Return the image.
```

For a **timeline**, list each stage with a short title, upper-row outcome, lower-row changing factor, and one icon. To show a shifting bottleneck, give a separate thin arrow with a start, an end, and a short label.

For a **four-panel feedback layout**, list positions and labels for lanes on the left, artifacts in the middle, usage stages on the right, and feedback underneath. Then specify each connection. For example, connect an input type to its artifact, that artifact to the step that uses it, and any updated conditions back to the input. If there is no feedback, draw a one-way flow. Explain only the symbols the reader needs.

## Run and Fall Back

Resolve `../../script/gemini.mjs` from the directory containing this skill's `SKILL.md`. Use Node.js 22 or later. Run the example from the workspace root, or use the resolved path. The script reads credentials from the environment. Check only whether they are set. If `GEMINI_BASE_URL` is unset or points to Google's API origin, use `GEMINI_API_KEY`. For another destination, use `GEMINI_RELAY_API_KEY`. The relay must support native Gemini image requests. If credentials or tools are unavailable, authentication fails, or output is unusable, draw an editable diagram such as SVG with the current model. For natural imagery, use an available image tool that respects material restrictions. When the user requests only a prompt, deliver the text without calling the service.

```sh
node script/gemini.mjs image --prompt-file ./figure-prompt.txt --out ./figure-draft
```

Add `--input ./previous.png` to edit an existing sketch. Specify only requested changes and name the confirmed boxes, arrows, labels, and layout to preserve. Read `path` from the response and inspect the file for text, cropping, colors, and connections. For publication, prefer redrawing shapes and text in SVG, TikZ, or the existing drawing tool. A bitmap inside a PDF or SVG remains a bitmap.
