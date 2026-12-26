---
title: "Why I kept single-pass inference in EdgeVision"
status: draft
published: false
---

# Why I kept single-pass inference in EdgeVision

I built EdgeVision around a practical question: when I inspect a steel surface, what do I want the model to tell me, and how much should I trust its answer? The project contains a six-class image classifier and a separate detector for locating defects. Those are different tasks. A classifier can identify the likely type of defect in an image without telling me where it is. A detector has to do both. Keeping those tasks separate was important when I evaluated whether to run the detector once or twice.

## What I was comparing

The original operating point ran the detector once at confidence 0.25. I also tried a configuration that runs the detector a second time on a horizontally flipped image. The two-pass configuration used a confidence threshold of 0.30. I wanted to see whether the additional view helped recover defects without creating too many extra boxes. Because these settings differ both in threshold and the number of passes, the comparison is between complete operating points rather than a clean measurement of the effect of flipping alone.

I compared 32 settings on 270 validation images. The two-pass configuration obtained the best F1 score during that comparison. That made it worth looking at, but I did not want to use the validation result as the final answer. I compared it against the single-pass configuration on 270 separate held-out images from NEU-DET. A predicted box counts as a match only when its class agrees and the intersection-over-union is at least 0.50, using one-to-one matching.

## What the test results showed

On the test images, the single-pass setting produced 354 true positives, 121 false positives and 250 missed boxes. Its F1 score was 0.6562. The two-pass setting produced 351 true positives, 145 false positives and 253 missed boxes. Its F1 score was 0.6382.

In other words, the additional pass gave me 24 more false positives and three more misses. That is the opposite of the improvement I hoped to see. I kept the single-pass setting rather than presenting the more complex configuration as an upgrade. The held-out comparison supports that decision for this dataset and these settings; it does not prove that flipped inference is always worse.

I also wanted to keep the distinction between F1 and average precision clear. F1 describes one operating point. The detector's mAP50 is a different evaluation measure. The separate pretrained YOLO11n run reached 58.9% mAP50 versus 17.7% for an earlier from-scratch detector, but multiple training settings changed together. I cannot attribute that gain solely to pretraining.

## What this means for inspection

A second pass sounds like additional information, but additional predictions only help when they improve the decision. In this comparison, the more elaborate procedure did not help. I also tested unfamiliar photos: at 25% confidence, the detector missed a visibly scratched sheet while returning two candidate boxes on brushed metal that had no verified defect labels. This is a reason to keep a person involved and avoid treating a blank result as proof that a surface is clean.

The classifier's 260 correct predictions out of 270 held-out images, and its 42.4% smaller quantized ONNX file, are encouraging for classification. Those figures do not establish box localization accuracy or clean-part rejection. I keep them separate when documenting the project.

## What I would revisit

Future tuning needs fresh evaluation data. I would want to compare different settings on an independent dataset, especially examples unlike the NEU-DET training images. [NEEDS DETAIL: whether I collected any independent deployment or factory images after the recorded experiments.] I also want to record the cost of the second pass under equivalent conditions before making a measured claim about latency. [NEEDS DETAIL: paired single-pass and two-pass latency and hardware, if measured.]

For now, the existing test results are enough to explain my choice. I kept single-pass inference because the recorded comparison favored it, not because I think the simplest model is always best.

Sources: [EdgeVision README](https://github.com/Mulasreeja15/edgevision-ai/blob/main/README.md), [operating sweep](https://github.com/Mulasreeja15/edgevision-ai/blob/main/steel/operating.json), [experiment notes](https://github.com/Mulasreeja15/edgevision-ai/blob/main/steel/EXPERIMENTS.md).
