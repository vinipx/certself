---
title: Online evaluators, Insights and alerts
---

# Online evaluators, Insights and alerts

## Score or discover

| | Online evaluator | Insights |
|---|---|---|
| Question | How well are we doing on this? | What is going on here? |
| You need | A clear thing to measure | Only a question about your traffic |
| You get | A score on runs or threads | Categories, with counts, errors and cost |

Use Insights to find a problem and an online evaluator to keep watching it.

Insights usually looks at a sample of conversations, so use its counts to compare categories, not to measure total traffic. Its categories don't change until you refresh them.

## One reply or the whole conversation

A **run-level** evaluator scores one step or reply. A **multi-turn** evaluator scores a whole thread, for example "was the problem solved?". It waits until the thread has been quiet for a set time, 10 minutes by default.

## Controlling cost

A judge on every trace can get expensive. Use a **filter** to pick the runs that matter and a **sampling rate** to score only a share of them.

## Alerts

An alert watches one metric: run count, cost, errors, feedback score or latency. You set the threshold and a window of up to 60 minutes.

- Errors can be counted or measured as a percentage. Use the percentage when traffic goes up and down a lot.
- To be warned about quality, score replies with an online evaluator, then alert on its **feedback score**.
- An alert covers **one environment of one agent**. Production and Staging each need their own.
- Notifications can go to Slack, PagerDuty, Dynatrace or a webhook.

## How to recognize it

| Clue | Think of |
|---|---|
| "We don't know what users want" | Insights |
| "Every reply must follow the policy" | An online evaluator |
| "Each reply is fine, but users leave unhappy" | A multi-turn evaluator |
| "Tell us within minutes" | An alert |

## Official documentation

- [Insights](https://docs.langchain.com/langsmith/insights)
- [Online LLM-as-judge evaluators](https://docs.langchain.com/langsmith/online-evaluations-llm-as-judge)
- [Multi-turn evaluators](https://docs.langchain.com/langsmith/online-evaluations-multi-turn)
- [Alerts](https://docs.langchain.com/langsmith/alerts)
