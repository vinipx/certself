---
title: Overview
---

# Monitor: overview

## What this domain tests

| Focus area | You should be able to |
|---|---|
| Reading traces | Find the step that went wrong |
| Threads | Group the turns of one conversation |
| Cost and sentiment | See where money goes and how users feel |
| Online evaluators and Insights | Score a known quality, or discover unknown patterns |
| Alerts | Get told when a number crosses a line |

## Key concepts

LangSmith records work at three sizes:

- A **run** is one step, such as a model call or a tool call.
- A **trace** is all the runs for one operation, usually one user request.
- A **thread** is all the traces of one conversation.

Traces belong to an agent and one of its **environments**, such as Production or Staging.

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| "Why did this request fail?" | The trace | It shows every step |
| "How good is each answer?" | An online evaluator | You know what to score |
| "What are people even asking?" | Insights | You don't know the categories yet |
| "Tell me when it gets worse" | An alert | It watches a threshold for you |
| "How has it changed this month?" | A dashboard | It shows the trend |

## Official documentation

- [Observability concepts](https://docs.langchain.com/langsmith/observability-concepts)
- [Dashboards](https://docs.langchain.com/langsmith/dashboards)
