---
title: Choosing and running models
---

# Choosing and running models

**The rule:** choose with a test on your own data, and design so that you can change your mind.

## Prove it first

A proof of concept answers one question cheaply. Agree on targets for quality, latency and cost. Then compare two or three models on real examples. A public leaderboard doesn't know your documents.

## Switch models without a redeployment

- The **Converse API** uses one request format for many models.
- **AWS AppConfig** holds the model ID outside the code. It releases a change step by step and can roll back when an alarm fires.
- A Lambda environment variable also avoids a code change, but it changes for everyone at once.

## Stay up when a model has trouble

| Problem | Response |
|---|---|
| A short burst of errors | Retry with exponential backoff and jitter (a random extra wait) |
| Not enough capacity in one Region | A cross-Region inference profile |
| The model fails for minutes | A **circuit breaker**: stop calling, return a fallback, test again later |

A **geographic** profile keeps processing inside an area such as the EU. A **global** profile can use commercial Regions around the world. When data must stay in an area, only the geographic one fits.

## Customized models

- **LoRA adapters** are small files that adjust a large model. On SageMaker AI, many adapters can share one base model through *adapter inference components*, so you don't pay for a full copy each.
- **SageMaker Model Registry** keeps versions in a model group with an approval status. A pipeline can deploy approved versions only.
- **Custom Model Import** brings a model that you customized elsewhere into Bedrock, if its architecture is supported.

## Official documentation

- [Cross-Region inference](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html)
- [Adapter inference components](https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-adapt.html)
- [Circuit breaker pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html)
