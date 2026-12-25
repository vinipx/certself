---
title: Middleware and sandboxes
---

# Middleware and sandboxes

## Middleware

Middleware runs your code at set points in the agent loop. There are two styles.

| Style | Hooks | Use it to |
|---|---|---|
| Node-style: runs at one point | `before_agent`, `before_model`, `after_model`, `after_agent` | Log, validate, update state, or end the run early |
| Wrap-style: runs around a call | `wrap_model_call`, `wrap_tool_call` | Retry, cache, change or skip the call |

`before_agent` and `after_agent` run once per invocation. The model hooks run on every model call.

The test is simple: if you must decide **whether or how often** a call happens, wrap it. A wrap-style hook can call the handler zero times, once or several times.

Look for prebuilt middleware before writing your own. It covers retries, model fallback, call limits, human approval, PII detection and summarization.

## Sandboxes

A sandbox is an isolated place for the agent to run code. In Deep Agents it is a backend, and it adds an `execute` tool for shell commands.

It protects **your host** from the agent. It does not protect what is **inside** the sandbox. If someone hides instructions in a document the agent reads, the agent can run commands in the sandbox and send out anything it finds there.

So never put secrets in a sandbox, not even short-lived ones. Instead:

- Keep the secret in a tool that runs outside the sandbox. This is the recommended way.
- Or use a proxy that adds the credentials to outgoing requests.

### Two ways to connect an agent and a sandbox

| | Agent in the sandbox | Sandbox as a tool |
|---|---|---|
| Agent runs | Inside the sandbox | On your server |
| API keys | Must be inside | Stay outside |
| Changing the agent | Rebuild the image | Update right away |
| Main cost | You build the communication layer | Network delay on each call |

By default each conversation (thread) gets its own sandbox. One sandbox shared by a whole assistant keeps files between conversations, so it needs a cleanup plan.

## How to recognize it

| Clue | Think of |
|---|---|
| "Try again", "cache", "skip the call" | A wrap-style hook |
| "Stop before calling the model" | `before_model` |
| "Wait for a person to approve" | Human-in-the-loop middleware |
| "Needs an API key" next to "sandbox" | Keep the key outside |

## Official documentation

- [Middleware overview](https://docs.langchain.com/oss/python/langchain/middleware/overview)
- [Custom middleware](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [Prebuilt middleware](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
- [Sandboxes](https://docs.langchain.com/oss/python/deepagents/sandboxes)
