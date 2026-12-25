---
title: Overview
---

# Test: overview

## What this domain tests

| Focus area | You should be able to |
|---|---|
| Code evaluators and LLM-as-judge | Match the evaluator to what you measure |
| Online and offline evaluators | Know which one has a reference answer |
| Experiments | Compare versions without being fooled by noise |
| Evaluator alignment | Make a judge agree with human experts |
| Datasets | Turn real failures into future tests |

## Key concepts

- A **dataset** is a collection of examples. An **example** has inputs, and can have reference outputs and metadata.
- An **experiment** is the result of running one version of your application on a dataset.
- An **evaluator** scores an output. Its score is stored as **feedback**.
- **Offline** evaluation runs on a dataset, before release. **Online** evaluation runs on real traffic, after release.

The two work as a loop. Online evaluation finds a problem, the problem becomes a dataset example, and offline evaluation proves the fix.

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| "Before release", "compare versions" | Offline | You have a dataset to run against |
| "Live traffic", "in production" | Online | There is no expected answer to compare with |
| "Valid JSON", "exact label" | Code evaluator | A rule can decide it |
| "Tone", "clarity", "helpful" | LLM-as-judge | It takes judgment |

## Official documentation

- [Evaluation concepts](https://docs.langchain.com/langsmith/evaluation-concepts)
- [Evaluation types](https://docs.langchain.com/langsmith/evaluation-types)
