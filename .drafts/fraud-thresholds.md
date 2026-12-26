---
title: "Tuning fraud thresholds: recall vs false alarms"
status: draft
published: false
---

# Tuning fraud thresholds: recall vs false alarms

When I evaluate a fraud detection system, I do not want to stop at a single score. A model that ranks risky transactions well is useful, but someone still has to decide which alerts to investigate. The threshold connects a model score to that decision. Setting it changes how many fraudulent transactions are found and how many legitimate transactions are flagged. In my fraud detection project, I used a chronological backtest to investigate that tradeoff without changing the model itself.

## How I evaluated the models

The benchmark uses the ULB credit card dataset distributed through TensorFlow. It contains 284,807 transactions and 492 fraud labels. I split the data at 60% and 80% of distinct timestamps so that transactions at the same timestamp stay together. That produced 162,992 training rows, 61,675 validation rows and 60,140 test rows. I excluded time and labels from the features. The split keeps the test window later than training, although it cannot guarantee different customers across the windows.

I compared logistic regression, LightGBM and XGBoost. I selected XGBoost because it had the highest validation average precision of the three models. Each model's threshold was chosen on validation to maximize recall within a false-positive budget of at most 0.1%. I then froze that threshold for the held-out window.

Average precision is a measure of how well the model ranks positive examples across thresholds. Recall at a chosen threshold answers a different question: what fraction of frauds did I catch? On the test set, XGBoost's average precision was approximately 0.79230, and recall at the selected threshold was 61 out of 77, or 79.22%. The numbers look almost identical when rounded, but they measure different things. This is why I try to report the counts and metric labels together.

## Two operating points

The saved capacity report explores seven validation false-positive budgets. With the stricter 0.01% budget, the model flagged 55 transactions in the test window: 52 were frauds and three false alarms. It missed 25 frauds. With the 0.1% budget used for the selected threshold, it flagged 93 transactions: 61 frauds and 32 false alarms. It missed 16.

The lower cutoff therefore added 38 analyst reviews and found nine additional frauds. The other 29 additional alerts were false alarms. The model stayed the same; only the threshold changed. Recall rose from about 67.53% to 79.22%. The second setting caught more frauds, but it also reduced the fraction of alerts that were genuinely fraudulent.

## Looking at workload

The project dashboard lets a reader replay these operating points and change the illustrative review cost and cost per missed fraud. If one review costs five dollars, the additional 38 reviews cost 190 dollars. Dividing that additional cost by the nine extra frauds caught gives a break-even amount of about 21.11 dollars per missed fraud. Those costs are assumptions, not measured business losses. A real review team may also care about review capacity and how quickly an alert reaches an analyst. [NEEDS DETAIL: whether there are approved real-world cost or review-capacity assumptions to discuss.]

I do not treat the score as an authorization decision. The prototype helps prioritize review and investigate model behavior.

## What I learned from the comparison

The test window contained only 77 frauds and spans a short observation period, so the results do not establish performance for another organization or a later time period. The project also records population stability index for features; a distribution shift alone does not prove that predictive accuracy fell. Before replacing a model, I would want delayed labels to confirm its performance.

For me, the important part is making the decision auditable. Reporting average precision, a selected threshold and the resulting confusion counts separately lets a reader see both ranking quality and review workload. [NEEDS DETAIL: any additional documented rationale for choosing the validation budget beyond the recorded protocol.]

Sources: [benchmark](https://github.com/Mulasreeja15/financial-fraud-detection-mlops/blob/main/benchmark.json), [capacity report](https://github.com/Mulasreeja15/financial-fraud-detection-mlops/blob/main/capacity.json), [evaluation implementation](https://github.com/Mulasreeja15/financial-fraud-detection-mlops/blob/main/fraud/evaluation.py), [README](https://github.com/Mulasreeja15/financial-fraud-detection-mlops/blob/main/README.md).
