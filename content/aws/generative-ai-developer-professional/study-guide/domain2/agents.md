---
title: Agents and tools
---

# Agents and tools

An agent is a loop: the model picks a step, a tool runs, and the model reads the result.

**The rule:** the model may choose, but limits live outside it.

## Who runs the tool

With client-side tool use, the model only *asks* for a tool. Your code checks the inputs, runs the tool and returns the result. That is where validation and permissions belong.

## The parts of Amazon Bedrock AgentCore

| Part | Job |
|---|---|
| Runtime | Runs your agent code in isolated sessions: up to eight hours on microVMs, or 14 days on Instances |
| Gateway | Turns APIs, Lambda functions and MCP servers into tools |
| Policy | Checks each tool call at the gateway, including its inputs |
| Memory | Short-term turns, and long-term facts taken from them |
| Identity | Credentials for agents and for the services they use |
| Observability | Traces and metrics |
| Evaluations | Scores for sessions, steps and tool calls |

Long-term memory needs at least one **memory strategy**. Without one, only the raw turns are kept. In Runtime, use a different session ID for each user, and have your backend check which user owns each session.

## Limits that hold

- **Steps:** set a maximum number of steps, a time limit and a budget. Then hand over to a person.
- **Actions:** a policy can deny refunds above $200. A sentence in the prompt can be talked away.
- **Tools:** with hundreds of tools, semantic search in the gateway gives the agent a short list.

## MCP servers

The **Model Context Protocol (MCP)** is a standard way to offer tools to any agent. Host short, independent tools on Lambda. Host tools with long tasks, open sessions or large dependencies in containers or AgentCore Runtime.

## Several agents

Split an agent when its areas have different tools and changes in one break another. A supervisor passes each request to a specialist. If one agent copes well, keep one.

## Official documentation

- [Isolated sessions](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html)
- [Policy in AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html)
- [Memory strategies](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-strategies.html)
