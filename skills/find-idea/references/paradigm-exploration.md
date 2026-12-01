# Explore New Problems and Research Paradigms

Use this reference when the user wants to pursue a major shift or when evidence suggests that the current problem definition, core assumptions, or evaluation approach is inadequate. Treat disruption as a research claim that needs support. State what would change and why that change would matter.

## First Principles

Start with the capability you want to achieve or the phenomenon you want to explain. List the key assumptions behind the current approach. Distinguish physical and mathematical constraints, practical resource limits, and design conventions that developed over time. Pick an assumption that could plausibly change. Work out which parts of the design would still be necessary and which could be redesigned, then check the related work.

Record the existing assumption, the capability it limits, the alternative assumption, and a testable prediction. Look for work that has already relaxed the assumption and revise your account of the existing approaches accordingly.

For example, consider selecting data cleaning operations based on their value to a downstream task. A minimal test compares a reasonable set of fixed rules with a strategy that uses downstream feedback. Control access to the feedback and the number of calls, and keep evaluation data separate. The example illustrates the reasoning. The candidate's novelty still requires verification.

## Overlooked Pain Points

Use records of actual use, interviews with practitioners, reproducible edge cases, or gaps in benchmark coverage to identify who is affected, under what conditions, and at what cost. Look for recurring failures of widely used methods that current evaluations fail to capture.

Specify the inputs, outputs, conditions of use, and success criteria. Check whether an existing task already covers the problem. Use representative data or a prototype to verify the problem and compare against well-tuned mainstream methods. When proposing to study an edge case separately, explain how representative it is and what happens when it fails.

For example, table selection in large databases might merit study as a separate task. Check existing retrieval, schema linking, and end-to-end approaches first. Then identify what gap remains at larger scales or when the system must handle realistic metadata.

## Changes in Technical Conditions

Identify a change in hardware, model capabilities, data availability, interfaces, or costs. State which previous constraint it changes. Use current evidence to distinguish capabilities that already exist from those the proposal still depends on.

Use a thought experiment with much more compute, storage, context, or a larger call budget to explore possibilities. Return to a finite budget and estimate the point at which a new approach begins to outperform the existing one. In the smallest useful test, vary the key resource or capability and measure quality and cost to see whether the proposed advantage appears under achievable conditions.

If a conclusion depends on a capability that does not yet exist, state the dependency, feasible proxy experiments, and what each proxy cannot establish. Compare against a strong version of the existing method adapted to the new conditions.

## Keep a List of Important Problems

When planning a long-term research direction, keep a list you can update. For each problem, record why it matters, what is holding it back, the closest existing work, what new evidence or technology would change your assessment, and the next low-cost test.

When you read work from another field or see a technical change, consider which problems on the list its mechanism might help address. Set an exploration budget and milestones for uncertain ideas based on the user's time and goals. Each milestone should leave useful evidence, data, tools, or a clearer understanding of where the idea fails.

## Turn Exploration into a Candidate You Can Evaluate

Use the following chain to make the proposal concrete. Then return to the main workflow to compare its research value, resource needs, and time window.

> When does the current paradigm fail? Which assumption or problem definition changes? What new capability or explanation follows? What result would overturn that judgment?

Describe what actually changed. It may be a new problem, a new method for an existing problem, or evidence about how an existing method behaves under new conditions. When introducing a new model, multiple agents, or a new workflow, explain whether it changes the mechanism that matters and use evidence to assess what it adds.

Prioritize comparisons with the strongest relevant methods and simple alternatives, then ablate the component or assumption behind the claim. If additional information, compute, or opportunities for interaction could explain the gain, control for them first. If a small experiment can test only part of the claim, state the remaining gap. A new task also needs evidence that the problem matters in practice and that the evaluation measures the right outcome.
