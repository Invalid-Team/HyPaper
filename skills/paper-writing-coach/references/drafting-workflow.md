# From Evidence to Draft

## Decide What the Prose Can Claim

Read the author's notes, methods, data, results, code, and papers. Extract the facts needed for the requested writing. For a full or multi-section draft, consider a separate worksheet with the proposed claim, evidence location, conditions and gaps, and planned section. For example, link a performance claim to its experiment run, table, and data split. Check sources for a short passage as well, without adding a worksheet.

| Material | What it can support |
| --- | --- |
| Run results, method records, or a locatable original source | Claims within the original settings, metrics, controls, and scope. Report overall performance when that is all the evidence supports. Attribute it to a component only with a control that can isolate its effect. |
| Abstract | The study object and conclusions explicitly stated there. Do not infer mechanisms, conditions, or quantitative comparisons found only in the full text. |
| Metadata, search results, or generated summaries | Leads for finding papers. Use metadata to verify publication details. Check findings and comparisons against the paper or official abstract. |
| Plans, expected results, or missing information | State hypotheses, proposed designs, or next steps as such. An observed result with limited coverage may be called preliminary. Keep expectations under plans until a run produces an observed result. |

Use the author's materials for their own samples, procedures, hyperparameters, values, failures, and ethics approvals. Use external sources to establish background and prior work. Use the author's evidence to describe the experiments they ran. For general background, avoid recalling specific numbers, sources, or priority claims without verification.

## Turn the Outline into Prose

1. **Build a traceable argument.** Connect the problem, documented gap, design, and verification. A technical paper can explain the mechanism by comparing old and new approaches on the same example. An evaluation paper should explain what is measured, how comparisons are made fair, and what conclusions the evaluation supports.
2. **Draft from evidence.** For a full paper, consider writing confirmed methods, main figures, and results first, then the introduction and discussion, and finally the abstract. Use [Section Tasks and Checks](sections.md) for individual sections. Give the drafting model verified materials and section requirements. If using Gemini, follow [Gemini Drafting and Fallback](gemini-drafting.md). For a paragraph that makes a judgment, give the evidence and explain why it supports the judgment. Match the organization to the field and venue.
3. **Resolve citations and gaps.** Check that the work exists and that the cited passage supports the particular statement. Use available search tools for missing references, including `deep-research` for a broader search when present. If search is unavailable, limit the draft to the material you can inspect and disclose the remaining checks. For an unclear citation, unsupported statement, or unrun experiment, verify, narrow, or omit the claim, and separately tell the author what is still needed.

For example, a table comparing the full system and a baseline can support a performance statement under those settings. List a component control separately if the author wants to attribute the difference to that component. Apply the same boundary to the title, abstract, contributions, and discussion.

## Separate Manuscript and Delivery Notes

Follow the requested or existing format. Keep necessary figure and table references and the bibliography. Follow the template or manuscript citation style. Check that every in-text citation resolves to an entry and that every used entry has an in-text citation. Keep legitimate citation marks, equation numbers, and template syntax. Put missing numbers, unverified citations, and outline notes outside the prose. Write a requested full draft to a workspace file, using Markdown only if there is no specified or existing format.

State gaps that affect use, such as results limited to a development split, findings verified only in an abstract, or missing method details. When gaps remain, say whether the draft is useful for discussion or internal review, or whether there is enough material to finalize it. Claim compliance with submission requirements only after checking them.
