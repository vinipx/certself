---
title: Deployment terms and regions
---

# Deployment terms and regions

## Six words to know cold

| Term | What it is | Example |
|---|---|---|
| Graph | Your agent's code | The support agent |
| Deployment | A running Agent Server with one or more graphs | `support-prod` |
| Revision | One version of a deployment | Today's bug fix |
| Assistant | A graph plus a configuration | The same agent with a formal prompt |
| Thread | The saved state of one conversation | Ana's chat |
| Run | One execution of an assistant, with or without a thread | Ana's latest question |

A run puts the others together: this assistant, on this thread, now.

## Assistants or revisions

- Change the **code** or a **secret**: create a revision.
- Change the **prompt, model or tools through configuration**: update the assistant. No redeploy is needed.

Every graph gets a default assistant. You can add more and roll each one back to an earlier version.

One trap: updating an assistant does **not** merge your change. Send the whole configuration, or the fields you leave out are gone.

## Regions

LangSmith Cloud has several regions, in the US, the EU and Asia-Pacific.

- You choose the region when you create the **organization**. It can't be moved later.
- Deployments use their organization's region, and they can't be moved either.
- One organization can't have workspaces in different regions.

To serve users from two regions, you need an organization and a deployment in each. They don't share threads or memory. Payment data is always stored in the US.

## Official documentation

- [Assistants](https://docs.langchain.com/langsmith/assistants)
- [Runs](https://docs.langchain.com/langsmith/runs)
- [Cloud regions](https://docs.langchain.com/langsmith/cloud-regions)
- [Regions FAQ](https://docs.langchain.com/langsmith/regions-faq)
- [Cloud platform features](https://docs.langchain.com/langsmith/cloud-platform-features)
