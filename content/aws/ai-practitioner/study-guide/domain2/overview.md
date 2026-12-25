---
title: Overview
---

# Fundamentals of GenAI: overview

## What this domain tests

| Task | You should be able to |
|---|---|
| 2.1 Concepts | Explain tokens, embeddings, foundation models and agents |
| 2.2 Strengths and limits | Say where generative AI helps and where it can go wrong |
| 2.3 AWS services | Match Bedrock, SageMaker AI, Quick, Kiro and others to a need |

## Key concepts

- **Foundation model (FM):** a large model trained on broad data that can do many tasks.
- **Large language model (LLM):** a foundation model for text. Most use the **transformer** design, which looks at a whole sequence at once.
- **Token:** the small piece of text that a model reads and writes. It may be a word or part of a word.
- **Embedding:** a list of numbers, or **vector**, that captures meaning. Similar things get similar vectors.
- **Chunking:** splitting long documents into pieces before creating embeddings.
- **Multimodal model:** a model that works with more than one type of data, such as text and images.
- **Diffusion model:** a model that creates an image by removing noise step by step.
- **Context engineering:** choosing what the model sees on each call: instructions, documents, history and tools.

## What can go wrong

| Limit | What it means |
|---|---|
| Hallucination | The answer sounds right but is false |
| Nondeterminism | The same prompt can give different answers |
| Low interpretability | It is hard to say why the model gave this answer |

## Paying by the token

With on-demand pricing you pay for input tokens and output tokens. Long prompts, long chat histories and long answers all cost more, and long answers also take more time.

## Is it worth it?

Technical scores don't show business value. Measure what the business cares about: conversion rate, time saved, revenue per user or customer lifetime value.

## Official documentation

- [Exam guide: Domain 2](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html)
- [What is generative AI?](https://aws.amazon.com/what-is/generative-ai/)
- [Bedrock key terminology](https://docs.aws.amazon.com/bedrock/latest/userguide/key-definitions.html)
- [Embeddings](https://aws.amazon.com/what-is/embeddings-in-machine-learning/)
- [AI hallucinations](https://aws.amazon.com/what-is/ai-hallucinations/)
