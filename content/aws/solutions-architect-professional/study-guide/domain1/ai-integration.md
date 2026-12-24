---
title: Integrating AI and ML
---

# Integrating AI and ML

An application needs an AI model, and AWS offers several ways to connect one. The exam asks which one fits your data rules, your traffic and your accounts.

**The rule:** choose the most managed option that meets every stated constraint. Take on more control only when a constraint forces you to.

## Calling a model with Amazon Bedrock

Amazon Bedrock gives you foundation models (large, pre-trained models) through an API, with no servers to run. One Region may not have enough throughput, so Bedrock can send requests to other Regions through an **inference profile**.

- A **geographic** profile keeps processing inside an area such as the EU.
- A **global** profile can use supported commercial Regions worldwide, and costs less.

Geographic doesn't mean one Region. If a rule names a single Region, neither profile meets it.

**Example.** A company calls Bedrock from Frankfurt. Prompts must stay in the EU. A service control policy (SCP), which sets the maximum permissions for accounts in an organization, denies every other Region.

1. The EU profile meets the data rule, but calls fail. Bedrock also checks permission for the model in the Regions it might route to, and the SCP denies them.
2. Allowing those Regions in the SCP makes it work, but also opens them to every other service the SCP covers.
3. An exception on `bedrock:InferenceProfileArn` exempts only the profile's routing. This is the tight fix.

### Sharing models across accounts

- **Third-party model with a negotiated price:** use managed entitlements. The management account, or a delegated administrator registered beforehand, accepts the offer and grants it to the organization. Accounts without an active grant pay public rates.
- **Custom model you created:** share it through AWS Resource Access Manager (RAM). The recipient, in the same organization, then copies it to the Region it needs.

## Building agents with Amazon Bedrock AgentCore

An agent is a loop: a model decides on a step, calls a tool, reads the result and repeats. AgentCore splits the work into parts:

- **Harness:** you declare the model, prompt, tools and memory. AWS runs the loop.
- **Runtime:** you bring the agent code and own the loop. With microVM compute, each session gets its own small virtual machine.
- **Gateway:** turns existing APIs and Lambda functions into tools behind one endpoint. It uses the Model Context Protocol (MCP), a standard way for agents to call tools.
- **Memory:** keeps conversation context and long-term facts about a user.

Start with the harness. Move to Runtime when you need your own framework, a graph-style workflow or two-way streaming, because the harness supports none of them.

Don't choose Amazon Bedrock Agents for a new design. It is now called Agents Classic and closed to new customers on July 30, 2026.

## Hosting your own model with SageMaker AI

Use SageMaker AI when you must host the model yourself. Look at the size of each request, how long it runs and what happens between requests.

| Option | Choose it when | Rule it out when |
|---|---|---|
| Real-time endpoint | Traffic is steady and answers must be fast | Requests run for many minutes |
| Serverless Inference | Requests are small and short, with idle gaps, and a slow first response is fine | The model needs a GPU or a VPC configuration |
| Asynchronous Inference | Each request is large (up to 1 GB) or slow (up to an hour) and can wait in a queue | A user is waiting for an instant answer |
| Batch transform | The whole dataset is ready before you start | Requests arrive one at a time |

People confuse the last two. Only Asynchronous Inference queues requests as they arrive. It can scale to zero instances between them.

Two designs handle scale:

- **Multi-model endpoint:** many models share instances and load when called. It suits models of similar size, built with the same framework, that can tolerate a slow first call. Give busy or latency-sensitive models their own endpoints.
- **Inference router:** one API in front of endpoints that serve the same model in different Regions or accounts. It prefers local endpoints and shifts when they are throttled or failing. The router lives in one Region, so it doesn't cover the loss of that Region, and it can't stream responses.

Bedrock inference profiles don't route traffic to your SageMaker AI endpoints.

## Answering from your own data

Retrieval Augmented Generation (RAG) finds relevant content first and gives it to the model with the question. A Bedrock **knowledge base** does the finding. Usually it splits documents into chunks and stores each as an **embedding**, a list of numbers that represents meaning.

Choose by the shape of the answer:

- **A passage in a document:** a standard knowledge base. AWS recommends the managed type by default. Choose a customer-managed one when you need to pick the vector store or access it directly.
- **A total or a list from tables:** a structured knowledge base. It turns the question into SQL and runs it through Amazon Redshift. Similar text can't add up sales. Give it a restricted, read-only role.
- **Facts linked across several documents:** GraphRAG, which reads only from Amazon S3.

### When search misses

Embeddings match meaning, so they can miss an exact part number. **Hybrid search** also searches the raw text. On a customer-managed knowledge base, it depends on the store: OpenSearch Serverless, Aurora and MongoDB support it when they have a filterable text field. Amazon S3 Vectors doesn't, so the query stays semantic.

A **reranker** only reorders what was found. It can't recover a missing document.

If answers are out of date, check the sync. Source changes appear only after the knowledge base syncs, unless you ingest documents directly.

### Sharing a knowledge base

Applications in other accounts can query a managed knowledge base with their own roles. Both sides must allow it: a resource policy on the knowledge base and an IAM policy on the caller. Knowledge bases that use your own vector store don't support resource policies.

## How to recognize it

- **"Processed only in the EU"** and more throughput: a geographic profile. **"Only in Frankfurt"**: no cross-Region profile.
- **"Existing APIs as tools"**: AgentCore Gateway.
- **"Keep our framework"** or **"voice streaming"**: AgentCore Runtime.
- **"Large files", "20 minutes each", "idle for hours"**: Asynchronous Inference.
- **"Hundreds of models, rarely called"**: a multi-model endpoint, with busy models kept apart.
- **"Total by region"** from tables: a structured knowledge base.
- **"Exact codes are missed"**: hybrid search, on a store that supports it.

Be suspicious of an option that treats every model or question the same way.

## Official documentation

- [Cross-Region inference](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html)
- [Geographic cross-Region inference and SCPs](https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html)
- [Managed entitlements](https://docs.aws.amazon.com/bedrock/latest/userguide/managed-entitlements.html)
- [Sharing a custom model](https://docs.aws.amazon.com/bedrock/latest/userguide/share-model.html)
- [AgentCore harness or Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-vs-runtime.html)
- [AgentCore Gateway](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html)
- [Agents Classic maintenance mode](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html)
- [SageMaker AI inference options](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)
- [Serverless Inference limits](https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html)
- [Multi-model endpoints](https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html)
- [Inference router](https://docs.aws.amazon.com/sagemaker/latest/dg/inference-router.html)
- [Managed knowledge bases](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-build-managed.html)
- [Structured data knowledge bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html)
- [Hybrid search and query settings](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html)
- [Knowledge bases across accounts](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-cross-account.html)
