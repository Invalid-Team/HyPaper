---
name: deep-research
description: Find, verify, and synthesize scholarly literature for reviews, research landscapes, key papers and debates, evidence gaps, or focused research questions. Prefer Gemini Search for discovery when a key is available. Otherwise, use the current model and available search tools. Route standalone idea evaluation or manuscript editing to the relevant workflow.
---

# Find and Synthesize Research Literature

## Define the Question

Turn the topic into a question that evidence can answer. Specify the population, period, or setting that most affects the search. If the scope is uncertain but work can proceed, state a provisional scope and start. Ask for clarification only when the missing information would change the main inclusion criteria. For a simple paper search, answer the question directly. For a review, describe methods, coverage, and disagreements.

## Search and Verify

1. **Prefer Gemini Search for discovery.** Follow [Search Routing and Fallback](references/search-routing.md) and run the shared script's `search` command. Use `GEMINI_API_KEY` for direct access or `GEMINI_RELAY_API_KEY` for a configured relay. When the destination's key is missing, a tool or request fails, or no web sources are returned, continue with the current model and available scholarly or web search. The current model verifies and synthesizes the evidence.
2. **Cover the question.** Start with representative work, then expand using its terminology and citations. Look for competing approaches, counterexamples, conflicting findings, evaluation methods, and recent work as needed. Note gaps that may be due to keywords, databases, or access. Stop when coverage is sufficient, more searching is unlikely to change the main conclusions, or the user's time budget is reached.
3. **Open the original sources.** Use a DOI, publication page, conference archive, preprint, or institutional copy to confirm title, authors, year, and version. Locate the text, figure, table, appendix, or abstract that supports each claim. Treat Gemini answers, indexes, and snippets as leads. When only metadata or an abstract is verified, limit claims to what it supports. Exclude unverifiable entries from the references. If external search is unavailable, analyze the supplied materials and state what could be verified.

## Synthesize and Deliver

Organize by research question or dimensions that allow a fair comparison. Explain where studies agree and whether differences in data, assumptions, methods, budgets, or evaluation account for disagreements. Separate author-reported findings, inferences across studies, and open questions. With sparse results, report actual coverage rather than equating an empty search with absence of prior work.

For a short answer, give key findings, checkable citations, and the main limitations. A full review can be delivered in Markdown, with research questions, scope and search dates, synthesis by theme, disagreements and gaps, conclusions by question, and references. Read [Review Method and Evidence Checks](references/survey-method.md) for search strategy, evidence tables, and final checks.
