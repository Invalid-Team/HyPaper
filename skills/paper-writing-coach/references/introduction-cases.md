# Three Cases for Introductions and Figures

## Decide What the Reader Needs to See

| Main contribution | What the reader needs first | Order |
| --- | --- | --- |
| A new mechanism for an existing problem | When prior approaches get stuck and which step the mechanism changes | Introduce the task and existing approaches. Identify the bottleneck, explain the insight and mechanism, and state the testable contribution. |
| A crucial constraint on an existing problem | The goal, the hard constraint, and why prior approaches cannot meet both | Define the setting, goal, and constraint. Compare tradeoffs, give the observation behind the solution, and show the design and evidence. |

For a mixed paper, lead with the best-supported contribution most important to the conclusion. Introduce others when they help explain it. Distinguish where prior methods fail from what makes the present problem hard. Trace each main claim to design and evidence. One experiment or design can support several claims.

## Three Transferable Approaches

### Alpha-SQL: Locate the Bottleneck Within an Existing Approach

Group related work into trained and zero-shot approaches, then identify the remaining limitation within the chosen approach. Explain how the core mechanism could address it. Describe the technical hurdle alongside the mechanism when helpful. A performance teaser answers what improved and under which conditions. A method overview answers where processing changed. Label the split and comparison conditions in the teaser, and limit development-set conclusions to that set.

### AFlow: Explain Representation and Search Separately

Frame workflow design as a search over code. Explain how candidates can be represented and how useful candidates are found under a budget. Show allowed combinations of nodes, operators, and edges in a representation figure. Show generation, evaluation, and updates in a process figure. To attribute gains to search, check whether the comparison isolates it at comparable representations, operators, evaluators, and budgets. Specify what is predefined, and separate one-time search cost from later usage cost.

### LEAD: Show Why the New Constraint Matters

Present a new setting for data selection: use the current training state to select samples iteratively while avoiding extra full-dataset inference in each round. Compare static and iterative approaches on adaptability and selection cost, then introduce the observation that training loss can be reused. In the method figure, trace offline preparation, online selection, and training feedback. Avoiding extra inference identifies one saved cost. To claim overall efficiency, account separately for preparation, selection, and training. Use separate evidence to assess the utility of the signal.

## Apply the Cases to a Draft

1. State the claim, conditions, and comparator in one sentence. Find the first sentence that explains why existing methods are insufficient. If the claim seems equally justified without it, give a specific failure condition and consequence.
2. Assign each opening figure a question. A result figure shows the comparison scope, a representation figure shows the candidate space, and a process figure traces data or feedback. Merge or remove redundant figures that answer the same question without adding information.
3. Match introductory claims to experiments or arguments. Use overall-effect wording when that is all the evidence supports. Identify further evidence before claiming mechanism, efficiency, or generalization.

Use the cases to illustrate writing decisions. Their results are not evidence for a different paper.
