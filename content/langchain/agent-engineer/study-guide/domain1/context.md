---
title: Context engineering
---

# Context engineering

Context engineering means giving the model the right information, in the right form, at the right time. Too little and the agent guesses. Too much and it loses the thread, and every turn costs more.

## Always loaded or loaded on demand

| | `AGENTS.md` (memory) | `SKILL.md` (skills) |
|---|---|---|
| Loads | In full, into the system prompt, on every run | Name and description at startup, the rest when needed |
| Good for | Conventions and preferences that always apply | Detailed steps for some tasks |
| Main risk | It grows and crowds every conversation | A vague description, so it is never picked |

Loading in layers is called **progressive disclosure**. A skill has three:

1. **Metadata:** the name and description, for every skill, at startup.
2. **Instructions:** the body of `SKILL.md`, when the skill is used.
3. **Resources:** files in `scripts/`, `references/` and `assets/`, only when the instructions call for them.

The description is all the agent has when it decides whether to open a skill. Say what the skill does and when to use it.

## Keeping long runs under control

Deep Agents does two things for you:

- **Offloading:** a tool result over 20,000 tokens (the default) is saved to a file. The agent keeps the path and a short preview.
- **Summarization:** near the model's limit (85% of its input window when that size is known), older messages are replaced by a summary. The original text is kept in the filesystem.

Two more tools are your choice:

- **Subagents** do heavy work in their own context window and return only the result.
- **Runtime context** carries data for one run, such as a user ID or a connection. Tools can read it. The model can't see it unless something adds it to a message or the prompt.

## How to recognize it

| Clue | Think of |
|---|---|
| "Applies to every conversation" | `AGENTS.md` |
| "Only needed for some requests" | A skill |
| "Dozens of results, only the conclusion matters" | A subagent |
| "Tools need it, the model must not see it" | Runtime context |

## Official documentation

- [Context engineering in Deep Agents](https://docs.langchain.com/oss/python/deepagents/context-engineering)
- [Skills](https://docs.langchain.com/oss/python/deepagents/skills)
- [Memory](https://docs.langchain.com/oss/python/deepagents/memory)
