---
title: Overview
---

# Build: overview

## What this domain tests

| Focus area | You should be able to |
|---|---|
| `create_agent` and `deepagents` | Pick the smallest harness that fits the job |
| Middleware | Choose the hook that runs at the right moment |
| Context engineering | Keep a long-running agent inside its context window |
| `AGENTS.md` and `SKILL.md` | Decide what loads always and what loads on demand |
| Sandboxing | Run code safely and keep secrets out of reach |

## Key concepts

An agent is a model that calls tools in a loop until the task is done. The **harness** is everything around that loop: the prompt, the tools and the middleware.

- **`create_agent`** (LangChain) is a small harness that you extend with middleware. Take what you need and skip the rest.
- **`create_deep_agent`** (the `deepagents` package) comes already assembled for long, complex work: a virtual filesystem, subagents, summarization and prompt caching.
- **LangGraph** is the runtime under both. Use it directly when you need low-level control over the steps.
- **LangSmith Managed Agents** runs the Deep Agents harness for you, so there are no servers to operate. It is in beta.

Deep Agents is not a different kind of agent. It is the same tool-calling loop with more built in.

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| A few tools, short conversations | `create_agent` | You don't need files or subagents |
| Long tasks, large documents, delegation | `create_deep_agent` | Those parts are built in |
| Fixed steps mixed with agent steps | LangGraph | You control the flow yourself |
| Deep Agents, but no infrastructure to run | Managed Agents | LangSmith hosts the runtime |

## Official documentation

- [Runtimes, frameworks and harnesses](https://docs.langchain.com/oss/python/concepts/products)
- [Agents](https://docs.langchain.com/oss/python/langchain/agents)
- [Deep Agents overview](https://docs.langchain.com/oss/python/deepagents/overview)
- [Managed Agents](https://docs.langchain.com/langsmith/python/managed-agents-overview)
