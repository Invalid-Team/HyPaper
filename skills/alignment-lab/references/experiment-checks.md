# Experiment Checks and Reporting

## Make Small Experiments Answer the Right Question

- Choose examples that distinguish the target behavior from common alternatives. Fix the controls and scoring rules before changing prompts or models. Record settings that affect the comparison: model and prompt versions, sample source and size, generation limits, temperature, randomness, and scoring method.
- For automatic scoring, inspect raw examples across the score range and cases likely to be misjudged. Distinguish what the scorer measures from what the research question asks. Include representative failures and the scope alongside aggregates.
- For Best-of-N, validate high-scoring outputs on held-out examples or with independent human judgments. Report the sample count and cost. If high scores do not track output quality, diagnose the scorer before using it for training.

## Interpret Scores and Trends

- Look at the task metric and quantities that help explain it. Classification may report both accuracy and loss, alongside task-appropriate baselines. For uniform guesses in binary classification, the log loss is `-ln(0.5)`. When classes are imbalanced, compare also with a simple baseline that reflects the class distribution.
- Compare preference scores on the same input first. To aggregate across inputs, pair each with a comparable reference answer, report relative differences, and check sensitivity to the reference choice. Call transformed scores probabilities only after validation on held-out data. Check calibration separately on the target task when using a preference-optimized model to examine confidence.
- For data, model size, or compute trends, consider both linear and log scales. Report sample sizes, variability, and fit intervals. Test the trend with additional data points before extrapolating.

## Find What Slows Feedback

- If inference is slow, check whether a smaller model preserves the signal or use a representative subset. Shorten key prompt examples where possible. If outputs are too long, verify that length limits and stopping conditions work as intended.
- When a small-sample result is close to noise, estimate the needed sample size from observed variation and the expected effect. Distinguish exploration from formal validation.
- For a surprising result, add the control that best distinguishes the two leading explanations. Record which question the experiment addressed, what happened, and the resulting decision.
