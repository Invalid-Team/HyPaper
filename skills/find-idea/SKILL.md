---
name: find-idea
description: Explore research directions and generate or narrow paper ideas, thesis topics, and new research paradigms. Compare proposed contributions with the closest prior work and design a minimal test suited to the research window, skills, and resources. Handle paper lookup, literature summaries, or prose editing as separate tasks when requested.
---

# Find and Evaluate Research Topics

Turn broad interests into topics with a clear question, a contribution that can be compared with prior work, and a feasible test. Adapt the process to whether the user is exploring a direction, refining an idea, or choosing among candidates. For an existing idea, preserve the core question and use the evidence to strengthen or narrow it.

Use `idea-evaluator` for a developed idea that needs a deeper novelty check, diagnosis of major risks, or an investment decision.

## Define the Problem and Evidence

- Start from the user's field, prior work, and observations. Identify the research subject, actual need, current obstacle, and constraints on skills or resources. Make initial recommendations under explicit assumptions. Ask for clarification only when the missing information could change the choice.
- Trace directly relevant literature to see how the problem evolved, what current methods achieve, and which limitations remain observable. Start with primary papers closest in question, data setting, and technical approach. Identify the work most likely to cover each proposed contribution and compare them directly. Mark novelty as unverified when evidence is thin, and name the papers or search terms to check.
- When the direction is open, read broadly. Map problems by subject, user, method, and data, noting representative work and recurring obstacles. Once the candidates are narrow, read closely enough to check assumptions, data, implementation, controls, and failure conditions. Recheck or reproduce the observation most likely to change the decision. When useful, bring the map and a specific question to a researcher familiar with the area.

## Match the Research Window to Skills and Resources

Treat the life of an idea as the period during which its core contribution remains distinct and valuable. Estimate it from the pace of nearby work, changes in baselines, data and tool dependencies, and how durable the problem is. Give an evidence-based range or acknowledge uncertainty. Categories such as applied, theoretical, or interdisciplinary work offer clues, not fixed timelines. Check current evidence for claims about trends.

- **Estimate the path to completion.** Include learning, obtaining data, implementation or proof, experiments and ablations, analysis, writing, and rework. Estimate the first decisive test separately from a result ready to share or submit, using the time actually available.
- **Match strengths and gaps.** Consider coding, debugging, theory, domain knowledge, data processing, experimental design, and collaboration. Map strengths to possible contributions, such as quick implementation and feedback, theoretical characterization, interdisciplinary problem definition, or data tools. Identify how to close the critical gaps. Judge actual capabilities rather than credentials, field of origin, or hours worked per day.
- **Handle timing risk.** Compare the work required with the research window. When time is tight, narrow the question, reuse reliable infrastructure, test the assumption most likely to invalidate the contribution, and look for value that survives improvements in baselines. If the window is too short and scope cannot shrink, explain why to pivot or pause. Keep the controls, analysis, and reproduction details needed even in a fast iteration.

## Generate or Refine Ideas

State the problem worth solving before picking a method. Start from failures of a credible baseline, limits of a theory, a performance bottleneck, or real constraints. Connect the observable limitation, hypothesized cause, proposed change, and measurable difference. Consider alternative explanations. When the phenomenon has not been observed or verified, present it as a hypothesis and propose an error analysis, counterexample, or small experiment.

For an established problem, select the dimensions tied to the bottleneck and generate a few candidates with distinct mechanisms or tradeoffs.

| Dimension | Where to look | What to test |
| --- | --- | --- |
| Better effectiveness | Which inputs, modalities, or domain knowledge are missing? Could real execution feedback correct a specific error? Group failures before diagnosing them. | Compare the target error and overall performance. Control extra information, calls, and compute to isolate the gain. |
| Faster execution | Can experience be cached or reused, independent stages run in parallel, or early stopping and routing avoid wasted work? | Compare end-to-end latency, throughput, and resources at matched quality. Include cache building, retrieval, routing, and coordination. Separate first-run costs from reuse. |
| Stronger robustness and generalization | Where do noise, ambiguity, tool failures, or domain shifts break the method? Could it clarify intent, recover, or separate a general mechanism from domain knowledge? | Test on perturbations, failures, and domains held out from tuning. Include recovery and interaction costs and compare both success rates and failure modes. |
| Lower data and lifecycle costs | Could synthetic data, active learning, human review, or distillation reduce labeling, initialization, training, or deployment costs? | At comparable quality, account for collection, teacher calls, review, training, and deployment. Check pseudolabel quality, leakage, and when costs can be amortized. |
| Broader transfer or scope | Can a mechanism transfer from another field, expose shared structure across tasks, or address an important setting that a general approach misses? | State when transfer works. Compare a unified method with strong task-specific baselines, or show where a specialized method applies and why it matters. |

For **analogy**, spell out the shared mechanisms or constraints, the adaptations needed, and when the analogy breaks. For **combination**, explain how the parts interact and test the added value against individual components, a simple combination, or an ablation. A new name or more modules is not evidence of novelty.

## Explore New Problems and Paradigms

Read [Paradigm Exploration](references/paradigm-exploration.md) when the user explicitly seeks disruptive innovation or evidence calls the current problem definition, assumptions, or evaluation into question. It covers first principles, overlooked needs, changing technical conditions, and keeping a list of important problems.

Turn exploration into a falsifiable claim and evaluate it using the criteria below. Match the exploration budget to the user's goals and deadline, with early milestones that reduce uncertainty.

## Compare the Candidates

Address these four points for each candidate and flag claims that still need verification.

1. **Novelty (delta).** What new problem, method, evidence, tool, or capability does it add relative to the closest work? Can the difference be distinguished from published work? For an established method in a new setting, name the added constraint, mechanism, or knowledge.
2. **Research value.** Whose problem does the difference solve? If the hypothesis is correct, what would it change in understanding or practice? Account for associated tradeoffs in quality, cost, interaction burden, or scope.
3. **Feasibility.** Are the required skills, data, tools, and conditions available? What is the largest gap, and can it be closed within the research window?
4. **Testability.** Which data or observable phenomenon, baseline or control, and metric or decision criterion can test the idea? Theory may use proofs, counterexamples, or boundary conditions. Empirical work needs suitable controls and error analysis. State what could weaken the hypothesis or change the choice.

Weigh the user's stage, resources, deadline, and longer-term theme. For an easy-to-start topic, test whether the contribution remains distinct if similar work appears. For a hard one, define an early milestone that reduces uncertainty. If a sequence of studies is planned, explain how the topic builds on prior work or enables the next study. Assess the type of novelty and publication prospects separately and flag missing evidence.

## Give the Next Step

Recommend a candidate and explain why. For each retained candidate, state its question, closest work or open lookup, expected delta, fit to skills and timing, biggest uncertainty, and smallest test that could change the decision. Use a compact table for several candidates and expand the leading one. For an existing idea, focus the answer on that idea.

A minimal test can be a targeted literature check, baseline error analysis, counterexample, or small controlled experiment. Test the assumption most likely to overturn the contribution first, set a budget, and state what result supports continuing, pivoting, or pausing. Separate evidence, inference, and proposed verification. If blocked, give the user a concrete question to take to a lab meeting or a colleague in another field.
