---
title: Security and durability
---

# Security and durability

## Authentication and authorization

| | Authentication | Authorization |
|---|---|---|
| Question | Who are you? | What may you do? |
| Handler | `@auth.authenticate` | `@auth.on` |
| Runs | On every request | For each resource, such as a thread |
| If it is missing | Strangers get in | Signed-in users see each other's data |

An `@auth.on` handler can add an owner when a thread is created, and return a filter so people only find their own. The most specific handler wins: `@auth.on.threads.create` is used before `@auth.on.threads`.

LangSmith deployments ask for a LangSmith API key by default. Self-hosted servers have no authentication until you add it.

## Secrets

Set secrets on the deployment, not in code. To change one, create a new revision. The form never shows stored values. Leave a value unchanged to keep it.

## What survives a crash

- **Checkpoints** save the state of one thread, step by step. They let a run continue after a crash.
- **The store** keeps memory across threads, such as a user's preferences.

The **durability mode** decides when checkpoints are written:

| Mode | Saves | Trade-off |
|---|---|---|
| `sync` | Before the next step starts | Safest, a little slower |
| `async` | While the next step runs | Fast, with a small risk of losing the last checkpoint. The Agent Server default |
| `exit` | Only when the run ends | Fastest, but a crash loses the progress |

## Work can happen twice

A run can be stopped and picked up again, for example during a new release. Anything after the last checkpoint may run a second time. Make outside actions, such as payments and emails, **idempotent**: doing them twice has the same effect as doing them once.

## Official documentation

- [Authentication and access control](https://docs.langchain.com/langsmith/auth)
- [Agent Server revisions](https://docs.langchain.com/langsmith/agent-server-revisions)
- [Durability modes](https://docs.langchain.com/oss/python/langgraph/checkpointers)
- [Persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
