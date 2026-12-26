---
title: "Why I kept single-pass inference in EdgeVision"
status: draft
published: false
---

# Why I kept single-pass inference in EdgeVision

I built EdgeVision because I wanted to know whether a model could help me spot defects on a steel surface. I cared about where the defect was, not just what kind it was. The six-class classifier and the separate detector answer those two questions, and I wanted to know whether running the detector twice actually helped.

## What I was comparing

The original operating point ran the detector once at confidence 0.25. I also tried a configuration that runs the detector a second time on a horizontally flipped image. The two-pass configuration used a confidence threshold of 0.30. I wanted to see whether the additional view helped recover defects without creating too many extra boxes. Because these settings differ both in threshold and the number of passes, the comparison is between complete operating points rather than a clean measurement of the effect of flipping alone.

I compared 32 settings on 270 validation images. The two-pass configuration obtained the best F1 score during that comparison. That made it worth looking at, but I did not want to use the validation result as the final answer. I compared it against the single-pass configuration on 270 separate held-out images from NEU-DET. A predicted box counts as a match only when its class agrees and the intersection-over-union is at least 0.50, using one-to-one matching.

## What the test results showed

On the test images, the single-pass setting produced 354 true positives, 121 false positives and 250 missed boxes. Its F1 score was 0.6562. The two-pass setting produced 351 true positives, 145 false positives and 253 missed boxes. Its F1 score was 0.6382.

In other words, the additional pass gave me 24 more false positives and three more misses. What surprised me was that the validation winner lost on the held-out test set. That was the opposite of the improvement I hoped to see. I kept the single-pass setting rather than presenting the more complex configuration as an upgrade. That is a result for these settings and this dataset, not a universal rule about flipping.

I also wanted to keep the distinction between F1 and average precision clear. F1 describes one operating point. The detector's mAP50 is a different evaluation measure. The separate pretrained YOLO11n run reached 58.9% mAP50 versus 17.7% for an earlier from-scratch detector, but multiple training settings changed together. I cannot attribute that gain solely to pretraining.

## What this means for inspection

A second pass sounds like additional information, but additional predictions only help when they improve the decision. In this comparison, the more elaborate procedure did not help. I checked two external Wikimedia photos qualitatively. At 25% confidence, the detector missed a visibly scratched sheet while returning two candidate boxes on brushed metal that had no verified defect labels. No checkpoint correctly labeled the scratches. This is a reason to keep a person involved and avoid treating a blank result as proof that a surface is clean.

The classifier's 260 correct predictions out of 270 held-out images, and its 42.4% smaller quantized ONNX file, are encouraging for classification. Classification accuracy and file size are not measures of box localization or clean-part rejection. I keep them separate when documenting the project.

## What I would revisit

All reported dataset metrics use the seeded NEU-DET split (1,259 / 270 / 270). I have no annotated factory or deployment images. Factory footage and camera capture are untested. Next, I would collect and annotate independent factory images, including clean surfaces and different lighting, then test the same operating points on that set.

I did not measure paired single-pass and two-pass latency. Single-pass detection measured 6.8 ms median / 8.9 ms p95 per frame on one local CPU thread. I would time both operating points on the same hardware and inputs before drawing any latency comparison.

For now, the existing test results are enough to explain my choice. I kept single-pass inference because the recorded comparison favored it, not because I think the simplest model is always best.

Sources: [EdgeVision README](https://github.com/Mulasreeja15/edgevision-ai/blob/main/README.md), [operating sweep](https://github.com/Mulasreeja15/edgevision-ai/blob/main/steel/operating.json), [experiment notes](https://github.com/Mulasreeja15/edgevision-ai/blob/main/steel/EXPERIMENTS.md).
