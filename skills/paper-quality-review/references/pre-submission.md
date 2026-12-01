# Review a Paper Before Submission

## Record the Available Materials

List the manuscript sections, appendices, PDF, source files, experiment materials, and venue requirements you reviewed. When important materials are missing, state which questions remain unresolved. If the user provides only an abstract, paragraph, or section, limit the review to what that material supports. Report a specific rule violation only when both the submission target and the currently applicable official requirement can be verified.

## Check the Issues That Could Change the Conclusion First

1. **Check whether the claims follow from the evidence.** Extract the main claims from the title, abstract, and introduction. Locate the corresponding methods, proofs, experiments, or other evidence. Check whether the conclusion extends beyond the objects of study, conditions, scope, or metrics that the paper verified. State what the authors claim, what the manuscript shows, and where the two diverge.
2. **Check whether the comparison supports the contribution.** Start with the closest work the manuscript cites and compare the task, setting, and main differences. For a new mechanism, ask whether the evidence isolates it from other changes. For a new setting, ask whether the constraints are clear and the methods follow the same constraints. If the literature coverage has not been verified, mark priority claims such as "first" as unverified or suggest narrower wording. Avoid inferring a lack of novelty from that gap alone.
3. **Check whether readers can follow the argument on their own.** Start at the first use of terms, symbols, and settings. Mark where readers lose the thread because a symbol changes meaning, a definition is missing, or a reference across sections is unclear. If the manuscript carries one example throughout, check that its inputs, intermediate states, and outputs are consistent. An example illustrates how a mechanism works. General effectiveness requires additional evidence.
4. **Check the submission materials.** Use the [production checks](production-checks.md) for the parts within the user's scope. Identify gaps in the research argument, manuscript or compilation problems, and verified venue requirements. Give research gaps priority over surface formatting issues.

For quantitative conclusions, use the [quantitative evidence checks](quantitative-evidence.md) to verify the metrics, comparisons, and execution conditions.

## Give the Author an Order for Revisions

| Severity | When to use it |
| --- | --- |
| Submission blocker | A specific defect undermines the central conclusion, or the current version clearly violates a verified requirement that applies to this submission. |
| Major | The issue materially affects interpretation, reproduction, or readability. It requires additional evidence, a narrower claim, a definition, or a change in organization. |
| Minor | The issue concerns local wording, formatting, or consistency. Correcting it leaves the research conclusion intact. |

List issues that need original sources, supplemental materials, run results, or official requirements under **Needs verification**. State what to check and which conclusion or submission decision could change.

For each major or blocking issue, give the **location, observation and evidence, affected claim or requirement, and smallest useful fix**. For example, in Section 4.2, Table 2 compares the new method and baseline at different inference budgets. The table supports a comparison of the complete setups. To attribute the gain to the search mechanism, add a baseline at the same budget. Otherwise, narrow the claim and report the cost. Group recurring local issues and give a representative example with a clear location.

Start the conclusion with the issue the author should resolve first and why. If an important question is still open, state what the current materials support and under which conditions. Provide scores or edit the manuscript when the user asks for that work.
