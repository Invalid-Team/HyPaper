# Section Tasks and Checks

| Section | Writing task | Delivery check |
| --- | --- | --- |
| Title | Name the subject, method, or contribution using the concepts that distinguish the paper. | Use terms the intended audience can find, and keep the title within the scope of the results. |
| Abstract | Use What for the question, Why for the gap or key observation, How for the approach, and So what for the result and implication. | Keep only background needed for the argument. Attach metrics, conditions, or comparisons to quantitative results, and match the paper's scope. |
| Introduction | Start with a concrete need, phenomenon, or theoretical question. Explain what the closest methods do and a specific condition or example they struggle with. Give the key observation and proposed approach. | Match contributions to designs and evidence. Show the practical or theoretical value of a new problem, or the specific difference from prior work for a new method. |
| Method overview | Describe the overall flow, inputs, outputs, and the challenge each main component addresses. Point to details. | A reader should be able to explain the mechanism and component relationships from the overview, figure, and caption. |
| Technical details | Begin with a design challenge. Compare prior and proposed methods on the same example where helpful. Show where processing changes before giving definitions, equations, pseudocode, or implementation. | Match objects, notation, and settings across the overview, details, and figures. Define inputs, outputs, and assumptions. Explain important branches in pseudocode. |
| Related work | Group by question or mechanism. State what each group established, where it applies, and how this work differs. | Use the original sources, paraphrase accurately, and cite them. Cover the closest work and compare on common terms. |
| Experiments and results | Organize by question. Introduce data and splits, baselines, metrics, and comparable settings. Then report main results, controls for mechanisms, and failures. Point out the comparisons in the figures that change the interpretation. | Trace each key result to a claim. Separate data used for tuning and model selection from evaluation data. Match conditions, units, and uncertainty across text and figures. |
| Discussion and limitations | Explain which conditions might produce the results, compare with the closest work, and identify credible alternative explanations. State which populations, datasets, or settings remain untested. Combine with results if appropriate for the venue. | Separate observations, interpretations, and untested inferences. Name which interpretation a limitation affects. Check whether the design rules out the alternatives relevant to a causal or mechanistic claim. |
| Conclusion | Explain what the research establishes, where it applies, and what remains to be answered. | Match the strength of the main conclusions to the evidence and state what the reader has learned. |

## Outline the Full Paper and Check Claims

Align four items for each core claim planned for the introduction. Use a compact table as a working aid and include it only when it fits the requested deliverable.

| Limitation of prior methods | Proposed contribution | Corresponding design | Test, argument, or evidence location |
| --- | --- | --- | --- |
| Rare entities in long inputs are often missed | Entity hints may help preserve rare entities | Detect entities and supply hints during generation | With the same model and budget, compare with and without hints on the target subset and overall |

This row illustrates a claim awaiting validation. Track unfinished tests in the outline, evidence table, or delivery notes. Use the material to decide whether the prose may state a hypothesis, a preliminary observation, or a supported conclusion. If a comparison establishes only system performance, report system performance and list the control needed to test a particular mechanism. Read the title, abstract, contribution paragraph, and main plots together to verify terminology, comparators, and scope.

## Figures and Paragraphs

Give every figure one reader question. Architecture diagrams show data and control flow, stages, and components. Result plots show metric, units, conditions, legend, and uncertainty where needed. A caption supports independent reading. The prose explains how the figure supports the argument. If the typeset draft is available, inspect fonts, lines, color distinctions, and cross-references at the template's actual column width.

Open a paragraph with its purpose, give the mechanism or evidence, and add a transition only when needed. Supply missing premises or evidence when reasoning jumps, or reorder sections. Check terminology, symbols, figure and table references, citations, and wording before applying the user's submission template.
