---
title: Agents and AWS services
---

# Agents and AWS services

## Agents

A chatbot answers. An **agent** works toward a goal: it decides on steps, uses **tools** such as an API or a search, and checks the results.

- **Memory** lets an agent remember. Short-term memory covers one conversation, and long-term memory carries over to the next.
- **Model Context Protocol (MCP)** is an open standard for connecting AI applications to data and tools. One standard replaces many custom connections.
- **Multi-agent systems** split work between specialists. In a **workflow** pattern, one coordinator hands out the tasks. In a **collaboration** pattern, agents work as peers.

## Which service

| Need | Choose |
|---|---|
| Use foundation models through an API, with no servers to manage | Amazon Bedrock |
| Full control over building and training models | Amazon SageMaker AI |
| Start from ready-made open models inside SageMaker AI | SageMaker JumpStart |
| Run agents securely in production, with any framework | Amazon Bedrock AgentCore |
| Write an agent in code with an open-source SDK | Strands Agents |
| Help developers plan and write software | Kiro |
| Let business users ask questions about company data | Amazon Quick |
| Modernize old applications and migrate them | AWS Transform |
| Use Amazon's own foundation models | Amazon Nova, through Bedrock |

The documentation now calls Amazon Quick "AWS Quick". The exam guide still uses the first name.

## Cost and performance on Bedrock

| Situation | Option |
|---|---|
| Requests come at any time, and you want to pay per use | On-demand |
| Thousands of prompts that can wait | Batch inference, at a lower price for select models |
| Not urgent, and a slower answer is fine | Flex service tier |
| Customers are waiting, and speed is worth a higher price | Priority service tier |
| Dedicated capacity at a fixed hourly price | Provisioned Throughput |

**Cross-Region inference** can send a request to another AWS Region that has capacity. The geographic type stays inside an area such as the EU. The global type can go anywhere and may cost less.

## Official documentation

- [What is Amazon Bedrock?](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html)
- [Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)
- [Service tiers](https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html)
- [Cross-Region inference](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html)
- [Multi-agent collaboration](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-patterns/multi-agent-collaboration.html)
- [Model Context Protocol](https://modelcontextprotocol.io/introduction)
