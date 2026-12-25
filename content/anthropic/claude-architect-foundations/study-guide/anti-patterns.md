---
id: anti-patterns
title: Anti-patterns guide
sidebar_label: Anti-patterns
---

import AntiPatternList from '@site/src/components/AntiPatternList';
import items from '../antipatterns';

# Anti-patterns guide

The CCA exam is specifically designed so that **wrong answers look reasonable**. Every distractor represents a real mistake that engineers make when they understand the concepts partially but haven't internalized the production trade-offs.

:::danger Study these before taking any practice questions
These anti-patterns appear in every domain. Recognizing a pattern helps you see why a tempting answer is wrong.
:::

<AntiPatternList items={items} />

---

## The meta-pattern

These anti-patterns share a common failure mode: **substituting probabilistic mechanisms for deterministic ones**.

| Task | Probabilistic (wrong) | Deterministic (correct) |
|---|---|---|
| Enforce tool ordering | Few-shot examples | Programmatic prerequisite hooks |
| Escalation routing | Self-reported confidence | Rule-based triggers |
| Schema compliance | Prompt instructions | `strict: true` + JSON schema |
| Loop termination | Text content parsing | `stop_reason` check |
| Error recovery | Retry everything | `isRetryable` flag |

When something must always happen, look for the deterministic mechanism. When a decision needs judgment, such as when to escalate, clear criteria and a few examples in the prompt are the right start.
