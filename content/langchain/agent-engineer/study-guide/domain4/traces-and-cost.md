---
title: Traces, threads and cost
---

# Traces, threads and cost

## Reading a trace

A trace is a tree. The top is the whole request, and the branches are the steps. Work down until you find the first step with a good input and a bad output. That is usually where the problem starts.

| View | Use it to |
|---|---|
| Trace | Debug one request |
| Thread | Follow the agent across turns |
| Trajectory | Read the messages in order, without the nesting |

## Grouping turns into a thread

Send the same `thread_id` (or `session_id`) in the metadata of every turn. A new ID starts a new thread.

Put it on **all** runs, including the child runs inside a trace. Child runs without it are left out when LangSmith adds up tokens and cost for the thread.

## Tracking cost

| Cost | How it is recorded |
|---|---|
| Model calls to common providers | Automatically, from token counts and a price table |
| Tools, search and other paid services | You send the cost on the run |

If you correct a price in the table, only new traces use it. Traces already logged keep their old cost.

## User sentiment

You can add a **sentiment attribute** to an insight and compare it across categories, or score sentiment with an online evaluator.

## How to recognize it

| Clue | Think of |
|---|---|
| "Each message shows up on its own" | Missing or changing `thread_id` |
| "The thread's cost looks too low" | Child runs without thread metadata |
| "Tool costs are missing" | Send them yourself |

## Official documentation

- [Configure threads](https://docs.langchain.com/langsmith/threads)
- [Cost tracking](https://docs.langchain.com/langsmith/cost-tracking)
