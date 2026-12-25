---
title: Overview
---

# Deploy: overview

## What this domain tests

| Focus area | You should be able to |
|---|---|
| Deployment terms | Tell a graph, deployment, revision, assistant, thread and run apart |
| Regions | Say where data lives and what can't be moved |
| Secrets | Change a key without putting it in code |
| Authentication and authorization | Separate "who are you?" from "what may you do?" |
| Storage durability | Know what survives a crash, and where it is kept |

## Key concepts

You deploy to **Agent Server**. It comes with an API, a task queue and storage:

- **PostgreSQL** keeps the lasting data: assistants, threads, runs and long-term memory. It also keeps checkpoints by default.
- **Redis** passes messages between servers and workers. No user or run data is stored there.
- **Queue workers** run your agent code. API servers only handle requests.

Agent Server adds its own checkpointer and store. Don't set them up in your graph code.

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| New code or a new secret | A new revision | A revision is a version of the deployment |
| New prompt or model, same code | An assistant | It holds configuration |
| "Users see each other's threads" | Authorization | They are signed in, but not limited |
| "Data must stay in the EU" | An organization in the EU region | The organization decides the region |

## Official documentation

- [Agent Server](https://docs.langchain.com/langsmith/agent-server)
- [Control plane](https://docs.langchain.com/langsmith/control-plane)
- [Data plane](https://docs.langchain.com/langsmith/data-plane)
