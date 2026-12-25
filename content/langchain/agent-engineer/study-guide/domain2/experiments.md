---
title: Experiments and datasets
---

# Experiments and datasets

## Reading an experiment

Agents don't give the same output every time, so one run is weak evidence. A small lead on a small dataset may be luck.

- **Repetitions** (`num_repetitions`) run each example several times. LangSmith shows the average, and you can open the standard deviation. Five examples with five repetitions is 25 runs.
- **More examples** cover more situations. Repetitions don't replace them.
- **A baseline** pins the experiment you want to beat.
- **The comparison view** marks what got better in green and worse in red. Look there even when the average went up: an average can hide cases that broke.

## Growing a dataset

Start with 10 to 20 examples written by hand. Then add:

| Source | When |
|---|---|
| Real traces with bad feedback, errors or long delays | Once you are in production |
| Runs corrected by experts in an annotation queue | When the expected answer needs fixing first |
| Synthetic examples | When you already have good ones to copy from |

Be careful with a run that went badly. Its output is the **wrong** answer. Correct it before you save it as the reference.

Adding a whole thread creates one example with the conversation as input and no reference output.

## Four offline tests

- **Benchmark:** which version is best?
- **Regression test:** did the new version break something?
- **Unit test:** does this one part follow the rule?
- **Backtest:** how would the new version handle past real traffic?

## How to recognize it

| Clue | Think of |
|---|---|
| "The result flipped when we ran it again" | Repetitions |
| "The average rose, but some cases worry us" | Comparison view, regressions |
| "Last month's real requests" | Backtesting |

## Official documentation

- [Repetitions](https://docs.langchain.com/langsmith/repetition)
- [Analyze an experiment](https://docs.langchain.com/langsmith/analyze-an-experiment)
- [Compare experiment results](https://docs.langchain.com/langsmith/compare-experiment-results)
- [Create and manage datasets](https://docs.langchain.com/langsmith/manage-datasets-in-application)
