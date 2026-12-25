---
title: Evaluation and safe releases
---

# Evaluation and safe releases

**The rule:** test every change on the same questions. Two or three quick tries don't show what you broke.

## Choose who scores

| Method | Good for | Watch out for |
|---|---|---|
| Automatic metrics | Answers with one right form | Good answers in other words score low |
| A judge model | Many answers, with reasons | It can prefer long answers or its own style |
| People | Tone, risk and hard cases | Slow and expensive |

Compare a sample of the judge's scores with ratings by people before you rely on it.

## Evaluate the parts

- **Retrieve only** tests the search.
- **Retrieve and generate** also tests the answer.
- For **agents**, score the steps and tool calls as well as the result. A right answer can hide five needless calls. AgentCore Evaluations can sample live sessions, check chosen traces or run over a set of sessions.

## A golden dataset

Collect normal questions, edge cases and past failures, with expected answers. Run them in the pipeline, and stop a release that scores lower. Add each new complaint.

## Release in steps

| Method | Do users see the new version? |
|---|---|
| Shadow test | No. It gets a copy of real requests |
| Canary | A small share does, and alarms can roll it back |
| A/B test | Two groups do, so that you can compare them |

## Learn from users

Store the question, answer, sources and version with every rating. A thumb down on its own tells you nothing about the cause.

## Official documentation

- [Evaluating RAG sources](https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html)
- [Evaluating with a judge model](https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html)
- [AgentCore evaluation types](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations-types.html)
