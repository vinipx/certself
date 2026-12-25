---
title: Security, privacy and governance
---

# Security, privacy and governance

**The rule:** put the control where nobody can skip it.

## Make a guardrail compulsory

| Reach | Control |
|---|---|
| A whole organization or many accounts | An Amazon Bedrock policy in AWS Organizations |
| Roles in one account | An IAM policy with the condition key `bedrock:GuardrailIdentifier` |

If an application adds its own guardrail to an enforced one, both apply and the stricter result wins.

## Private access

An **interface endpoint** (AWS PrivateLink) lets a VPC reach Bedrock without the internet. Its endpoint policy can limit the models and actions. Gateway endpoints exist only for S3 and DynamoDB.

## Personal data

Remove it as early as you can.

1. Find it in S3 with **Amazon Macie**.
2. Redact text with **Amazon Comprehend** before you index it.
3. Mask what is left with a guardrail.
4. Delete old data and logs with S3 Lifecycle rules.

## Access to tables

**AWS Lake Formation** limits rows, columns and cells by role. Let the assistant query with the role of the user, not with one powerful role for everyone.

## Two kinds of record

| Question | Source |
|---|---|
| Who called which model, and when? | AWS CloudTrail |
| What did the prompt and the response say? | Model invocation logging |

Invocation logging is **off by default**, and you turn it on in each Region. It covers only calls through the `bedrock-runtime` endpoint. It can't bring back earlier text. The logs may hold personal data, so encrypt them and limit who can read them.

## Trace and explain

- Store the source and version of each document as metadata, and log which chunks each answer used.
- Show **citations**, so readers can check a claim.
- **SageMaker Model Cards** record the purpose, limits, risk rating and test results of a model.
- To test fairness, send pairs of prompts that differ in one attribute, and compare the scores.

## Official documentation

- [Requiring a guardrail with IAM](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-permissions-id.html)
- [Guardrail enforcement across accounts](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html)
- [Model invocation logging](https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html)
