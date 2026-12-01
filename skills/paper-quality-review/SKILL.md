---
name: paper-quality-review
description: Evaluate a specific paper or manuscript from the perspective of a reader or reviewer. Use for critical reading, pre-submission review, checking experiments and baselines, giving feedback on figures and the argument, and prioritizing revisions after peer review.
---

# Evaluate Paper Quality

Choose the depth of the review based on the user's goal and materials. For a full paper, read the title, abstract, contribution paragraph in the introduction, and main results figures and tables together. Record the claims and evidence a reader can locate directly. Then verify the key claims in the methods, related work, limitations, and appendices. When reviewing an abstract or selected sections, start there and flag judgments that require the full text, prior work, or experiments. State which materials the review covered.

## Trace Contributions to Evidence

1. **Restate the claims.** In one or two sentences, identify the setting, problem, central contribution, and closest known comparison. Distinguish the capability the paper claims from the conditions its results cover.
2. **Assess novelty and value.** For a new problem, check the need, definition, scope, data or source materials, and validity of the evaluation. For a new method, ask why it works, what it adds technically or theoretically, and which comparison would attribute the gain to that addition. For established components combined or applied in a new setting, check for new constraints, mechanisms, or knowledge. When assessing novelty against prior work, consult the original sources and state the boundaries of the search.
3. **Check the main evidence claim by claim.** Locate the figure, table, experiment, argument, or primary material behind each key conclusion and assess how far it supports the claim. For technical papers, check the strongest relevant baselines, diagnostic simple controls, comparable data or information access, fair budgets and tuning, metrics that address the claim, and differences large enough to stand up to plausible uncertainty. Depending on the claim, check ablations, failure cases, sample coverage, data leakage, information needed for reproduction, or alternative explanations. For theoretical work, prioritize definitions, assumptions, proofs, and counterexamples. For qualitative work, prioritize the source materials, analysis process, and alternative interpretations.
4. **Follow the reader's path.** Check whether the introduction explains why the problem matters and whether the reader can trace the central observation through the proposed method to its evidence. Check transitions, figure and table readability, whether titles and captions convey the intended point, and whether symbols, units, and references in the text agree. Prioritize writing, formatting, and grammar issues by how much they affect understanding.

For a manuscript with quantitative comparisons, read the [quantitative evidence checks](references/quantitative-evidence.md) when the user questions the reliability of the results or the paper's main contribution depends on comparative experiments.

For pre-submission review, use the [pre-submission workflow](references/pre-submission.md). Rank confirmed problems by impact and list items that still need verification separately. For English, figures and tables, LaTeX source, or a rendered PDF, see the [production checks](references/production-checks.md). For a request covering one item, review that item and its immediate context.

## Give Feedback the Author Can Act On

Open with the strongest contribution the paper establishes and the most important gap in the evidence. Identify strengths with concrete support, then order issues by impact. For each major issue, give the **location, specific finding, affected claim, and smallest useful fix**. If evidence shows how an experimental choice affects a conclusion, explain the effect. When evidence is missing, say what to inspect or add.

If the user provides reviewer comments, map each to the relevant claim and manuscript material. Identify where the authors need more evidence, where they need to revise a claim, and where they need to explain an existing design choice. Prioritize issues that could change the central conclusion. When the user asks for a score or a review by a venue's standards, state the criteria used and any limits of the evidence.
