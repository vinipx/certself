---
id: intro
title: Study guide introduction
sidebar_label: Introduction
---


# CCA Foundations study guide

Welcome to the community study guide for the **Claude Certified Architect — Foundations (CCA)** certification. This guide covers every domain tested on the exam, with task statements from the official exam guide, version 1.2 (December 2026).

:::tip What this exam actually tests
The CCA does not test whether you know how to *use* Claude. It tests whether you can *architect* production-grade Claude applications — designing multi-agent systems, configuring Claude Code for teams, building reliable MCP integrations, and making the right engineering trade-offs under production constraints.
:::

## How to use this guide

1. **Start with the overview** — understand the exam format, all 6 scenarios, and the 6-week study plan at [the overview page](/anthropic/claude-architect-foundations/overview)
2. **Read each domain** — use the sidebar to navigate domain deep-dives in order of exam weight (Domain 1 → 2 → 3 → 4 → 5)
3. **Drill the anti-patterns** — review the canonical wrong answers before sitting any practice questions
4. **Practice** — work through [flashcards](/anthropic/claude-architect-foundations/flashcards) (concepts) then [quiz](/anthropic/claude-architect-foundations/quiz) (application)
5. **Target weaknesses** — the quiz lets you filter by domain and difficulty level; drill your weak domains

## Exam weight at a glance

| Domain | Topic | Weight |
|--------|-------|--------|
| 1 | Agentic Architecture & Orchestration | **27%** |
| 3 | Claude Code Configuration & Workflows | **20%** |
| 4 | Prompt Engineering & Structured Output | **20%** |
| 2 | Tool Design & MCP Integration | **18%** |
| 5 | Context Management & Reliability | **15%** |

Domains 1 + 3 alone make up 47% of the exam. If time is short, prioritize them.

## A mental model that helps

Most wrong answers on the CCA are architecturally plausible but miss a single key trade-off. The exam rewards one consistent mental model:

**If a rule must always hold, enforce it in code.** Use hooks, prerequisites, permission rules or schema validation for ordering, compliance and limits. A prompt can guide Claude, but it can't guarantee anything.

**If the call needs judgment, guide it with a prompt.** Clear criteria and a few examples are the right tool for decisions such as when to escalate a support case, or which review findings matter. The exam guide recommends both for escalation.

Some habits that follow from this:
- `stop_reason` over text parsing
- Programmatic prerequisites over system prompt instructions
- `isRetryable` flags over generic retry logic
- JSON schema + `strict: true` over "ask Claude nicely"
- Scoped tools over giving agents everything

## Official preparation resources

| Resource | URL |
|----------|-----|
| Anthropic Academy (free courses) | [anthropic.skilljar.com](https://anthropic.skilljar.com) |
| Agent SDK docs | [code.claude.com/docs/en/agent-sdk/overview](https://code.claude.com/docs/en/agent-sdk/overview) |
| Claude Code docs | [code.claude.com/docs/en/overview](https://code.claude.com/docs/en/overview) |
| Tool use docs | [platform.claude.com/docs/en/agents-and-tools/tool-use/overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) |
| MCP documentation | [modelcontextprotocol.io/docs](https://modelcontextprotocol.io/docs/getting-started/intro) |
| Official exam guide, version 1.2 | [Download PDF](https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf) |
