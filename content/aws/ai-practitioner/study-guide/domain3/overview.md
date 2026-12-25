---
title: Overview
---

# Applications of Foundation Models: overview

This is the largest domain. Most questions ask you to choose between a few ways to get better answers from a model.

## What this domain tests

| Task | You should be able to |
|---|---|
| 3.1 Design | Choose a model, set its parameters and explain RAG and agents |
| 3.2 Prompting | Pick a prompting technique and name the risks |
| 3.3 Training | Tell pre-training, fine-tuning and distillation apart |
| 3.4 Evaluation | Choose a way to measure quality and business value |

## Choosing a model

Start from what the task needs: the type of data, the languages, the speed, the length of the input and the price. The largest model is rarely the right first choice. A smaller one may be good enough, faster and cheaper.

## Settings that change the answer

- **Temperature** controls randomness. Use a low value for facts and a high one for creative work. Some newer models don't offer it.
- **Top P** and **Top K** limit which next words the model may consider.
- **Maximum length** caps the answer. If answers stop in the middle of a sentence, look here first.

None of these teach the model anything new.

## Retrieval Augmented Generation (RAG)

RAG finds relevant passages in your documents and adds them to the prompt. The model answers from them, so answers can be current and can show their sources. The model itself doesn't change.

1. Split the documents into chunks.
2. Turn each chunk into an embedding.
3. Store the embeddings in a **vector store**.
4. For each question, find the closest chunks and add them to the prompt.

**Amazon Bedrock Knowledge Bases** can do these steps for you. AWS options for storing vectors include Amazon OpenSearch Service, Amazon Aurora, Amazon Neptune and Amazon RDS for PostgreSQL. If your data is already in one of them, that is often the easiest place.

## How to decide

| If the situation says | Choose |
|---|---|
| "Information changes often", "cite the source" | RAG |
| "Always in our style", "thousands of labeled examples" | Fine-tuning |
| "Same long document in every request" | Prompt caching |
| "Must take actions in other systems" | An agent |

## Official documentation

- [Exam guide: Domain 3](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain3.html)
- [Inference parameters](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html)
- [Knowledge Bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)
- [Prompt caching](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html)
- [Choosing a vector database](https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-an-aws-vector-database-for-rag-use-cases/introduction.html)
