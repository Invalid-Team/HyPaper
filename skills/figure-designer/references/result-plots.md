# Plot Experimental Results

## Choose a Plot and Read the Data

| Comparison | Common plot | What to check |
| --- | --- | --- |
| Methods on the same metric and dataset | Use a dot plot or grouped bars, with small multiples for several panels | Compare settings on equal terms. Start bars at zero. Use a dot plot with a clearly labeled range for fine differences. |
| Training steps, scale, or parameter sensitivity | Line or point-and-line plot | Use actual step counts and intervals. Keep missing runs visible, and do not connect unrelated categories as a trend. If smoothing, state the window and whether raw data are shown. |
| Quality versus latency, budget, or throughput | Scatterplot, with an observed Pareto frontier if useful | State measurement conditions and check whether higher or lower is better on each axis before marking the frontier. |
| Variability across runs or a sample distribution | Points, box plot, or point estimates and intervals. Retain raw points for small samples | State the number of independent repeats and whether bars show SD, SE, a confidence interval, or another statistic. Do not invent error bars for one run. |
| Matrix or dense observations | Heatmap or raster data | Label color scale units, range, and missing values. Use a common scale across comparable panels where practical. |

Check samples, units, metric direction, splits, versions, filters, aggregation, and denominators. Keep missing observations distinct from confirmed zeros. If only a screenshot or prose result is supplied, look for the original table or logs. Digitize only on request, and mark the resulting estimates as approximate. With no data, offer a blank template or concept sketch. Use simulated data only when requested, and label it as illustrative in both the figure and delivery note.

## Render and Verify

1. Use the project's plotting entry point, or write a script that reads the source table, result file, or logs. Specify filtering, joins, ordering, and aggregation. Reuse series order, palette, and type sizes within the paper. Record the resampling method and seed where applicable.
2. Plot at the intended column width. Export PDF or SVG, and PNG when a preview helps. Label log scales, truncated axes, and transformations. Share scales across comparable panels. Avoid using color or ranges to exaggerate a result. In the caption, state the split, units, and meaning of intervals and keep claims within what the figure shows.
3. Run the script and check at least one key comparison and its statistic against the input. Preview at the final size to check fonts, ticks, color scales, legends, and cropping. Deliver the figure, script, command to reproduce it, and the source result file.
