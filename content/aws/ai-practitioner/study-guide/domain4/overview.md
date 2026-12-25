---
title: Overview
---

# Guidelines for Responsible AI: overview

## What this domain tests

| Task | You should be able to |
|---|---|
| 4.1 Responsible systems | Recognize bias, legal risks and good data, and name tools that help |
| 4.2 Transparency | Explain why people need to understand a model, and what that can cost |

## The words to know

| Term | In plain words |
|---|---|
| Fairness | Looking at how the system affects different groups |
| Explainability | Being able to understand how the system behaves |
| Transparency | Telling people enough to decide if and how to use it |
| Robustness | Working correctly with unexpected inputs too |
| Veracity | Giving answers that are true |
| Safety | Preventing harmful output and misuse |
| Controllability | Being able to monitor and steer the system |

## Bias starts with data

A model learns what its data shows. If a group is missing or treated unfairly in the data, the model is likely to repeat it. Good datasets are **diverse**, **balanced**, and taken from **known, reviewed sources**.

Look for bias with **subgroup analysis**: compare results for each group, because a good average can hide a bad result. Human audits and checks on label quality help too.

## Bias and variance

These are also statistics terms, with a different meaning:

| Problem | Training data | New data | Cause |
|---|---|---|---|
| Underfitting (high bias) | Poor | Poor | The model is too simple |
| Overfitting (high variance) | Good | Poor | The model memorized its training data |

## Legal and business risks

Generative AI can produce content that is too close to someone's protected work, treat people unfairly, or state false things with confidence. Any of these can lead to legal claims and lost trust.

## Transparency has a price

Simple models are easier to explain. Complex ones may be more accurate but harder to follow. The bigger the effect on a person's life, the more an explanation matters.

- **SageMaker Model Cards** record a model's intended use, risk rating, training details and results in one place.
- **Bedrock Guardrails** block harmful content and topics that you choose.
- **Human-centered design** tells people when AI is involved, shows why it decided something, and gives them a way to respond.

Choosing a smaller model that does the job is a responsible choice too, because it uses less energy.

## Official documentation

- [Exam guide: Domain 4](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html)
- [Responsible AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html)
- [Overfitting](https://aws.amazon.com/what-is/overfitting/)
- [SageMaker Model Cards](https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html)
- [Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)
