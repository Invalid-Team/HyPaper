---
name: paper-writing-coach
description: Turn the author's research notes, methods, figures, results, and references into an outline, a paragraph, a section, or a full paper, or revise an existing manuscript. Prefer Gemini for explicit requests to draft prose when a usable key is available, then check the claims against the evidence. Route standalone literature reviews and reviewer feedback separately.
---

# Coach Academic Paper Writing

Start from the user's evidence and stage of writing. Write the core claim in one sentence, with the question, gap, key observation, and scope. Match each contribution to a design and evidence. Read existing notes, figures, logs, and references first. Follow the user's requested language and format, the target venue, or the existing manuscript.

## Choose the Deliverable

- **Outline:** Turn research material into a paragraph plan. For each paragraph, give the question, claim, evidence, and open items. For a discussion with an advisor, highlight the tradeoffs that need a decision.
- **Prose:** Draft the requested paragraph, section, or full paper. Verify claims and sources using [From Evidence to Draft](references/drafting-workflow.md), then prefer Gemini `chat` as described in [Gemini Drafting and Fallback](references/gemini-drafting.md). If the key is unavailable, the call fails, or the user restricts external sharing, draft with the current model. Recheck facts and citations against the original material. Keep open items outside the manuscript.
- **Revision:** Fix the logic connecting the question to the evidence before editing sentences, symbols, and formatting. Preserve the author's technical meaning. If the evidence supports a narrower claim, explain the change and its basis.

## Apply Section Guidance

Read [Section Tasks and Checks](references/sections.md) to outline a full paper or draft or revise a section. Use **What / Why / How / So what** to check an abstract. When outlining the whole paper or revising its introduction, methods, and experiments together, align each limitation of prior work with the proposed contribution, design, and verification. Follow disciplinary and venue conventions for section order.

Read [Three Cases for Introductions and Figures](references/introduction-cases.md) when the introduction lacks a clear argument or the opening figure is undecided. State what the paper chiefly establishes, then decide whether to lead with the mechanism or the new setting and constraints.

Before delivering a full draft, read the title, abstract, contribution claims, and main evidence together. Match scope, terminology, and numbers, and check in-text citations and references in both directions. If the user requests a submission draft and important evidence or checks are still missing, deliver the finished material and identify the missing step.
