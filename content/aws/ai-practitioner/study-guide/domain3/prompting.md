---
title: Prompt engineering
---

# Prompt engineering

A prompt can hold an **instruction** (what to do), **context** (what to know), **input** (what to work on) and the **format** you want back. Being specific helps more than being long.

## Techniques

| Technique | What you do | Use it for |
|---|---|---|
| Zero-shot | Ask with no examples | Simple, common tasks |
| Single-shot | Give one example | Showing a format |
| Few-shot | Give a few examples | A format or judgment that is hard to describe |
| Chain-of-thought | Ask for reasoning step by step | Math and problems with several steps |
| Negative prompt | Say what to leave out | Keeping objects or styles out of an image |
| Prompt template | Reuse a prompt with blanks to fill in | The same task with different inputs |

Few-shot prompting is also called in-context learning. The examples are only in the prompt, so the model isn't trained.

## Risks

| Risk | What happens |
|---|---|
| Prompt injection, or hijacking | Text in the input makes the model follow someone else's instructions |
| Jailbreaking | A user gets the model to ignore its safety rules |
| Exposure | The model reveals private data or its own instructions |
| Poisoning | Harmful content gets into the data that the model learns from or reads |

A prompt that says "never do this" helps, but it isn't a security control. Add input checks, guardrails and limited permissions.

## Managing prompts

**Amazon Bedrock Prompt Management** stores prompts outside your code. You can add variables, compare variants and save **versions**. A version is a snapshot, so you can go back to an earlier one.

## Official documentation

- [Prompt engineering guidelines](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html)
- [What is prompt engineering?](https://aws.amazon.com/what-is/prompt-engineering/)
- [Common prompt attacks](https://docs.aws.amazon.com/prescriptive-guidance/latest/llm-prompt-engineering-best-practices/common-attacks.html)
- [Prompt Management](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html)
