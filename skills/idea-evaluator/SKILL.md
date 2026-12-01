---
name: idea-evaluator
description: Evaluate whether an existing research idea is worth pursuing. Check novelty and feasibility before committing, diagnose findings that challenge the main hypothesis, compare candidates, and decide whether to proceed or pivot. Use the closest prior work and propose the smallest test that could change the decision.
---

# Evaluate a Research Idea

Start with the user's decision. Restate the research question, key mechanism or evidence, proposed contribution, and applicable conditions in one sentence. Note the data and resources already available. Contributions may define a new problem, improve an existing method, study a new setting, or provide new evidence. Identify which claim justifies the investment. When information is missing, evaluate conditionally and ask only about gaps that could change the recommendation.

When an implementation is proposed, distinguish the direction, specific question, core idea, and current implementation. Specify what must change under which conditions and why the idea might work. Choose a control that tests it, with data or observations, metrics, and decision criteria. When the implementation is doubtful, determine whether the issue affects the core idea or only the implementation.

## Check What Could Change the Decision

1. **Novelty and research value.** Search from different angles, such as question and method or mechanism and use setting. Open the closest primary works and verify relevant methods, assumptions, evidence, and scope. Explain what each already covers, what difference remains, and why it matters. Separate the closest prior work from the most diagnostic experimental controls. State the search boundaries and remaining leads.
2. **Core claims and risks.** Read [Decision Checks](references/decision-checks.md). First ask whether existing results weaken the core claim, whether strong controls are in place, and whether decisive evidence is obtainable. For each risk that affects the decision, state the evidence, impact, and resolution. A fair comparison that directly tests the main claim can justify narrowing it or pivoting when results go against it. Design a bounded follow-up for a single run, mismatched comparison, high uncertainty, or an unsuitable metric.
3. **Timing and capabilities.** Estimate separately the time to the first decisive test, the critical path to a complete result, and the window in which the contribution remains distinct. Use available work hours, skills, collaborators, data access, and compute. Identify the most likely bottleneck among data acquisition, implementation or derivation, controls, debugging, writing, and rework. Infer the window from nearby progress and dependencies. Consider smaller scope, alternative data, or collaboration when time is short.

When a confirmed blocker settles the decision, state the basis, scope, and smallest viable pivot. Expand the comparison only when uncertainty remains.

## Assess Gains, Tradeoffs, and Evidence

- Consider **effectiveness** (quality or accuracy), **efficiency** (end-to-end cost at matched quality), **robustness** (noise, failures, and shifts), **resource savings** (data, labor, and total cost), and **scope** (transfer, unification, or applicability). Choose the dimensions that matter to the core contribution. Specify the comparison, claim, evidence, and tradeoff. A meaningful improvement on one dimension may justify the topic.
- For measured results, give the comparison conditions and uncertainty. For a mechanism, explain the proposed causal chain and testable predictions. If a different base model, extra information, compute, postprocessing, or sample selection could explain the gain, assess system performance separately from attribution to the core component. If asked to score, define the scale, mark unmeasured or inapplicable items separately, and avoid false precision.
- For theoretical derivations, qualitative evidence, economic identification, legal interpretation, or claims of a paradigm change, read [Frameworks by Method and Contribution](references/methods-and-paradigms.md).

## Recommend Whether to Proceed

Recommend **proceeding, gathering evidence before deciding, or pivoting**, with the main reason and its conditions. Compare candidates under the same question, resource, and timing assumptions. Give one priority test with inputs, controls or evidence sources, a decision criterion, a budget, and what each outcome changes. Distinguish evidence, reasoning about mechanisms, and remaining checks. Scope the recommendation to the current version of the idea.
