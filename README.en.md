# HyPaper

<p align="center">
  <a href="https://github.com/Invalid-Team/HyPaper/stargazers"><img src="https://img.shields.io/github/stars/Invalid-Team/HyPaper?style=flat-square&logo=github&label=stars" alt="GitHub stars"></a>
  <a href="https://github.com/Invalid-Team/HyPaper/network/members"><img src="https://img.shields.io/github/forks/Invalid-Team/HyPaper?style=flat-square&logo=github&label=forks" alt="GitHub forks"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-lightgrey?style=flat-square" alt="License">
</a>

[简体中文](README.md) · [Skill index](skills/README.md) · [Changelog](CHANGELOG.md)

HyPaper is a collection of skills for academic research and writing. Use a skill to refine a research question, review the literature, plan experiments, draft a manuscript, design figures, or prepare a paper for submission.

## Quick start

Simply drop the URL of this repo into your AI agent and ask it to install the skill:

```text
Install this skill and set up its dependencies: https://github.com/Invalid-Team/HyPaper
```

Or install it manually:

1. Download or clone HyPaper and open the project root in Codex.
2. Ask Codex to read the `SKILL.md` for the task you want to do. Include your goal and any relevant notes, papers, data, or draft text.
3. Keep the `skills/` and `script/` directories together if you move the project so the skills can find the shared Gemini script.

```text
Read skills/deep-research/SKILL.md. Find representative papers on my research question, verify the sources, and summarize the evidence and limitations.
```

```text
Read skills/paper-writing-coach/SKILL.md. Use my methods, results, and references to draft an introduction. Flag claims that still need evidence.
```

## Skills

| Skill | When to use it |
| --- | --- |
| [find-idea](skills/find-idea/SKILL.md) | Turn a broad topic into testable research questions. |
| [idea-evaluator](skills/idea-evaluator/SKILL.md) | Assess an idea's novelty and feasibility, identify the closest prior work, and plan a small validation study. |
| [research-guide](skills/research-guide/SKILL.md) | Plan a research project, set milestones, and decide what to do next. |
| [deep-research](skills/deep-research/SKILL.md) | Find and verify academic sources, then synthesize agreements, disagreements, and gaps in the evidence. |
| [alignment-lab](skills/alignment-lab/SKILL.md) | Design and iterate on experiments in language model behavior and AI alignment. |
| [paper-writing-coach](skills/paper-writing-coach/SKILL.md) | Outline, draft, or revise a manuscript using the research materials you provide. |
| [figure-designer](skills/figure-designer/SKILL.md) | Plot experimental results and design overview figures, methods diagrams, and workflows. |
| [paper-quality-review](skills/paper-quality-review/SKILL.md) | Critically read a paper, check a manuscript before submission, or prioritize revisions based on reviewer feedback. |

## Optional Gemini integration

The shared [Gemini script](script/gemini.mjs) requires Node.js 22 or later and uses built-in modules. Set the credentials in the environment that runs Codex.

| Command | Used by | What it does |
| --- | --- | --- |
| `search` | `deep-research` | Uses Gemini with Google Search grounding to discover sources for verification and synthesis. |
| `chat` | `paper-writing-coach` | Supports drafting and revision, with `--session` to continue a conversation across runs. |
| `image` | `figure-designer` | Uses Nano Banana to generate or edit concept sketches. Quantitative plots use the underlying experimental data. |

| Environment variable | Purpose |
| --- | --- |
| `GEMINI_API_KEY` | API key for direct requests to Google Gemini. |
| `GEMINI_BASE_URL` | Base URL for a custom Gemini-compatible relay. It may include `/v1` or `/v1beta`. |
| `GEMINI_RELAY_API_KEY` | API key for the relay. |
| `GEMINI_RELAY_AUTH` | Relay authentication mode. Defaults to `x-goog-api-key` and also accepts `bearer`. |

A custom relay must support Gemini's native `generateContent` endpoint. For `search`, it must also pass through the Google Search `groundingMetadata` in the response. When Gemini is unavailable, the skills continue with the current model and available tools.

Run this command from the project root to see the available options.

```sh
node script/gemini.mjs --help
```

## Credits

[https://github.com/HKUSTDial/Supervisor-Skills](https://github.com/HKUSTDial/Supervisor-Skills)
