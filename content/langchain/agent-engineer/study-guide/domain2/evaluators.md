---
title: Choosing and aligning evaluators
---

# Choosing and aligning evaluators

## Which evaluator

| Evaluator | Best for | Watch out for |
|---|---|---|
| Code | Rules: valid JSON, exact label, required field | It can't judge tone or meaning |
| LLM-as-judge | Tone, clarity, meaning | It can be wrong, so check it against people |
| Pairwise | "Which of these two is better?" | It gives a preference, not a score |
| Summary | One number for a whole experiment, such as precision | Offline only |
| Human | Setting the standard | Slow, so use it on a sample |

Start with code when a rule can decide. It is fast, cheap and gives the same answer every time.

## The answer or the path

An agent can reach a right answer in a wrong way, for example by skipping a required check. A **trajectory** evaluation looks at the messages and tool calls along the way, not only the final reply.

## Reference or no reference

A **reference-based** evaluator compares the output with an expected answer. It only works offline, because real traffic doesn't come with expected answers.

A **reference-free** evaluator looks at the output on its own, for safety, format or tone. It works in both places.

## Aligning a judge

A judge is only useful if it agrees with your experts. In LangSmith:

1. Pick outputs from experiments or runs.
2. Have an expert label them in an annotation queue. Start with at least 20, with both good and bad ones.
3. Run the judge on the same examples. The **alignment score** is the share where the judge and the expert agree.
4. Read the disagreements, improve the judge's prompt and test again.

Then add new labeled examples. A prompt tuned on 20 examples may only have learned those 20.

## How to recognize it

| Clue | Think of |
|---|---|
| "Experts disagree with the judge" | Alignment with human labels |
| "Hard to score, easy to compare" | Pairwise |
| "No expected answer" | Reference-free |

## Official documentation

- [Evaluation types](https://docs.langchain.com/langsmith/evaluation-types)
- [Trajectory evaluations](https://docs.langchain.com/langsmith/trajectory-evals)
- [Improve a judge with human feedback](https://docs.langchain.com/langsmith/improve-judge-evaluator-feedback)
- [Audit evaluator scores](https://docs.langchain.com/langsmith/audit-evaluator-scores)
