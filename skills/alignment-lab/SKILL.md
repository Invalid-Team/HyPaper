---
name: alignment-lab
description: Design and iterate on empirical AI alignment experiments that compare language model behavior. Prototype prompts, design evaluations and controls, analyze failures, scale experiments, and choose the next experiment from the results.
---

# Advance Empirical Alignment Research

Prioritize experiments that quickly reduce the uncertainty most likely to change the next decision. Use this workflow for research that directly observes and compares language model behavior, at the user's current exploration, execution, or writing stage.

## Explore and Gather Initial Evidence

1. Define the behavior or hypothesis, a comparison that can distinguish it, the primary measurement, and the observation that would change the decision. Use directly relevant prior work to establish what is already known and what the proposed experiment adds. Read the methods, results, and relevant appendices of papers that affect the design. Start with abstracts and figures for less direct work.
2. Start with the least expensive prototype that can answer the question. Try a few diagnostic cases without examples, and keep the raw outputs and failures. Use those observations to clarify the context or output the task requires. To measure the effect of examples, compare handpicked few-shot prompts with zero-shot prompts. Separate prompt development cases from final evaluation cases.
3. If manual exploration warrants a follow-up, turn it into a reproducible small batch. Pin model versions, prompts, data splits, sampling, and scoring. Record raw outputs and anomalies. Before scaling, check whether the signal appears on held-out cases or state which uncertainty the next batch addresses.

## Run, Diagnose, and Scale

- Rank experiments by expected information, implementation and run costs, and effect on the decision. If there is no signal, check whether task inputs, controls, sampling, and scoring distinguish known good and bad outputs before blaming the design, implementation, or hypothesis. Keep a traceable record of negative and surprising results.
- Increase sample size, model size, or training complexity gradually. Explain what the smaller experiment cannot answer. If comparing quality with a suitable scorer, consider Best-of-N as a baseline. Before fine-tuning or reinforcement learning, ask whether existing baselines and small tests already answer the question.
- If a new paper is close, compare its question, models, data, and metrics. Reuse its evidence where the work overlaps, design a meaningful comparison where it differs, and adjust the contribution claim accordingly.
- Set up a repeatable feedback loop. If over budget, try a smaller model, subset, or shorter outputs that preserve the key signal. Scale only when the result could affect a conclusion. Read [Experiment Checks and Reporting](references/experiment-checks.md) for evaluation and diagnosis details.

## Use Results to Choose the Next Step

For each round, report results, interpretation, and the next step together. Support the interpretation with the main control, sample size, primary metrics, and representative cases. Identify explanations the evidence cannot rule out. Pick the next experiment, state what it answers, and specify when to proceed, adjust, or pause. For meetings or weekly reports, summarize progress, next actions, and specific blockers, including the settings needed to read the figures or give feedback. When writing a paper, work backward from the core claim to identify missing controls or checks.
