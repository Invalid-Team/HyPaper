[Read in Simplified Chinese](README.zh-CN.md)

## Skills

| Skill | What it does |
| --- | --- |
| [find-idea](find-idea/SKILL.md) | Explores research directions and generates or narrows candidate topics. |
| [idea-evaluator](idea-evaluator/SKILL.md) | Evaluates a research idea and helps decide whether to proceed, gather more evidence, or change direction. |
| [paper-writing-coach](paper-writing-coach/SKILL.md) | Builds an outline from research materials, drafts a section or full paper, and revises a manuscript using the available evidence. Prefers Gemini for drafting prose and continues with the current model if a key is missing or the request fails. |
| [paper-quality-review](paper-quality-review/SKILL.md) | Supports critical reading, pre-submission review, and planning revisions in response to peer review. |
| [figure-designer](figure-designer/SKILL.md) | Creates result plots, lead figures, and method diagrams. Prefers Gemini for concept sketches and uses actual data for quantitative plots. |
| [research-guide](research-guide/SKILL.md) | Helps plan and carry out research. |
| [alignment-lab](alignment-lab/SKILL.md) | Helps design and iterate on experiments about language model behavior and AI alignment. |
| [deep-research](deep-research/SKILL.md) | Finds, verifies, and synthesizes academic literature. Prefers Gemini Search when a key is configured and otherwise uses the current model and available search tools. |

`deep-research`, `figure-designer`, and `paper-writing-coach` share one script and use its `search`, `image`, and `chat` commands, respectively. Keep the relative locations of the `skills/` and `script/` directories when moving or installing the bundle. [script/gemini.mjs](../script/gemini.mjs)
