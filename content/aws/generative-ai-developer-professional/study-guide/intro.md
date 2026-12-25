---
title: Study guide introduction
sidebar_label: Introduction
---

# AWS Certified Generative AI Developer, Professional study guide

This exam is about building with models, not training them. A typical question describes an application that almost works, and asks for the change that fixes it.

## How to use this guide

1. Read the [overview](/aws/generative-ai-developer-professional/overview) for the format, weights and study plan.
2. Work through the domains, heaviest first.
3. Learn the [tempting wrong answers](./anti-patterns.md) before you start practicing.
4. Drill concepts with [flashcards](/aws/generative-ai-developer-professional/flashcards), then apply them in the [quiz](/aws/generative-ai-developer-professional/quiz).
5. Take a full [timed run](/aws/generative-ai-developer-professional/mock), then go back to your weakest domain.

New to generative AI? Start with the [AI Practitioner exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html). This guide assumes you know what a token, an embedding and a prompt are.

## The idea that ties it together

**Find the step that fails, and fix that step.** An answer passes through data, retrieval, the prompt, the model, tools and delivery. The wrong options often improve a different step, or ask the model to do a job that belongs in code.

## Services that are closing

The exam guide still names services that AWS has closed to new customers. Know what they do, and know what replaces them in a new design.

| Named in the guide | Status | For new work, look at |
|---|---|---|
| Amazon Bedrock Agents (now Agents Classic) | Closed to new customers since July 30, 2026 | Amazon Bedrock AgentCore |
| Amazon Q Developer IDE plugins | Support ends April 30, 2027 | Kiro |
| Amazon Q Business, Amazon Kendra | Closed to new customers | See each service's notice |
| SageMaker Clarify, Model Monitor, Ground Truth, Amazon A2I | Closed to new customers | See each service's notice |
| AWS App Runner | Closed to new customers | See the service's notice |

AWS lists services that are [closed to new customers](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html) and services [whose support is ending](https://docs.aws.amazon.com/general/latest/gr/sunset_services.html), with links to the notices.
