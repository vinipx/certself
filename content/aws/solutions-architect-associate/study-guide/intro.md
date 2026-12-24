---
title: Study guide introduction
sidebar_label: Introduction
---

# SAA-C03 study guide

The exam rarely asks what a service is. It describes a situation where two or three options would work, then adds one constraint that makes one of them best.

:::note This track is still growing
Study pages cover part of each domain so far, and the question bank is too small for a full-length mock.
:::

## How to use this guide

1. Read the [overview](/aws/solutions-architect-associate/overview) for the format, weights and study plan.
2. Work through the domains, heaviest first.
3. Learn the [tempting wrong answers](./anti-patterns.md) before you start practicing.
4. Drill concepts with [flashcards](/aws/solutions-architect-associate/flashcards), then apply them in the [quiz](/aws/solutions-architect-associate/quiz).
5. Take a [timed run](/aws/solutions-architect-associate/mock), then go back to your weakest domain.

## The idea that ties it together

**Find the deciding constraint first.** Read the last sentence of the question before the options.

| The question says | It favours |
|---|---|
| Least operational effort | Managed services over anything you run yourself |
| Most cost-effective | The cheapest option that still meets every stated requirement |
| Highly available | More than one Availability Zone |
| Decouple, or absorb spikes | A queue between the components |
