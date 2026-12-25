---
title: Overview
---

# Security, Compliance, and Governance for AI Solutions: overview

## What this domain tests

| Task | You should be able to |
|---|---|
| 5.1 Securing AI systems | Choose the control or service that meets a security need |
| 5.2 Governance and compliance | Match evidence, logging and policy needs to AWS services |

## Who protects what

AWS secures the cloud: buildings, hardware and the managed service itself. You secure what you do in the cloud: your data, who has access, and your application. Preventing **prompt injection** in your application is your job, even when the model runs on Amazon Bedrock.

## Which service or feature

| Need | Choose |
|---|---|
| Decide who may call a model | IAM roles and policies |
| Reach Bedrock without the public internet | AWS PrivateLink |
| Manage encryption keys | AWS KMS |
| Find personal data in S3 | Amazon Macie |
| Hide personal data in prompts and answers | Bedrock Guardrails |
| Let an agent act for a user | AgentCore Identity |
| Limit what an agent may do with its tools | Policy in AgentCore |
| See who made which API call | AWS CloudTrail |
| Keep the full prompts and answers | Bedrock model invocation logging |
| See how a resource's settings changed | AWS Config |
| Scan software for known vulnerabilities | Amazon Inspector |
| Download AWS compliance reports | AWS Artifact |
| Get recommendations on cost, security and performance | AWS Trusted Advisor |

CloudTrail and invocation logging are easy to confuse. CloudTrail records **that** a call was made and by whom. Invocation logging keeps **what was said**, and it is off until you turn it on.

## Reducing hallucinations

- **Grounding:** give the model trusted sources, for example with RAG.
- **Contextual grounding checks** in Bedrock Guardrails compare the answer with the source and the question.
- **Output validation:** check the answer before anyone uses it.

## Governing data and models

- **Data lineage** shows where data came from and what happened to it. A **data catalog**, such as the one in AWS Glue, helps people find data and understand it.
- **Residency** is about where data is kept. **Retention** is about how long.
- The **Generative AI Security Scoping Matrix** sorts projects by how much of the model you own:

| Scope | You are |
|---|---|
| 1. Consumer app | Using a public AI app |
| 2. Enterprise app | Using a business app with AI features |
| 3. Pre-trained models | Building your own app on an existing model |
| 4. Fine-tuned models | Adapting an existing model with your data |
| 5. Self-trained models | Training a model from scratch |

The higher the scope, the more you are responsible for.

## Official documentation

- [Exam guide: Domain 5](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain5.html)
- [Shared responsibility model](https://aws.amazon.com/compliance/shared-responsibility-model/)
- [Prompt injection security](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-injection.html)
- [Security Scoping Matrix](https://aws.amazon.com/ai/generative-ai/security/scoping-matrix/)
- [Model invocation logging](https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html)
