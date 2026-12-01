---
name: figure-designer
description: Create and review scientific figures, including benchmark comparisons, training curves, ablations, efficiency tradeoffs, paper teasers, motivating examples, method overviews, and experiment workflows. Plot quantitative results from real data. Prefer Gemini or Nano Banana for concept sketches and redraw in editable vector format when needed.
---

# Create Scientific Figures

## Decide What the Figure Should Answer

Identify the question, comparison or process, and whether the figure is single-column, full-width, or another size. Read existing data, figures, and definitions first. Reuse the paper template and supplied labels, units, fonts, and formats. Ask the author only when missing information would change what the figure means. Otherwise, proceed with stated assumptions.

| Figure purpose | Workflow |
| --- | --- |
| Quantitative results, such as curves, benchmarks, ablations, distributions, and error bars | Read [Result Plots](references/result-plots.md). Generate from data with Matplotlib, Seaborn, PGFPlots, or the project's plotting library. Gemini may suggest a layout or palette. Generate values, ticks, error bars, and legends in code. |
| Concept figure, such as a teaser, motivating example, method overview, or workflow | Read [Gemini Image Prompts](references/gemini-prompts.md). Prefer Gemini for a sketch when a key is available. Redraw verified labels and connections in SVG or vector PDF for editable or publication-ready output. If the key is missing or the request fails, draw the vector figure with the current model. |
| A mix of quantitative and illustrative panels | Generate panels separately, then compose them. Keep the plot scales and annotations intact. Do not have the image model redraw the quantitative panel. |

## Check Before Delivering

- For plots, verify source data, aggregation, selection, and annotations. For diagrams, verify text, stage relationships, boundaries, and arrow directions. Reuse the example and terminology from the original figure or introduction where applicable.
- Preview at the intended size and check for cropping or overlapping labels and legends. Distinguish series by line style, symbol, or direct label as well as color. State the subject, conditions, necessary abbreviations, and conclusion scope in the caption.
- Deliver the requested files. Include a reproducible script and data source for a plot, and an editable source or a clear sketch label for a diagram. Prefer true vector PDF or SVG for submission charts and line art. Embed photographs, micrographs, or continuous pixel data at a resolution suited to the original and the template. For an audit, report observable issues, their locations, and practical fixes.
