---
title: Prompts and structured output
---

# Prompts and structured output

**The rule:** a prompt asks, and code enforces. If something must always be true, don't leave it to the prompt.

## Manage prompts like code

**Amazon Bedrock Prompt Management** stores a prompt as a template with variables.

- The **draft** changes each time you save it.
- A **version** is a fixed snapshot. Applications should call a version.

This gives several services the same wording and shows which version was in use.

## Get JSON that follows a schema

A stricter prompt makes broken JSON rarer. **Structured outputs** make the response follow your JSON schema. A value can still be wrong, so keep checks for business rules. If the answer hits `max_tokens`, the JSON is cut off, so leave enough room.

## Chain steps with Flows

**Amazon Bedrock Flows** links prompts, conditions, knowledge bases and Lambda functions in a visual builder. A **version** of a flow is a fixed snapshot. An **alias** points to a version, and your application calls the alias. To roll back, point the alias at the earlier version.

Use a flow when you know the steps in advance. Use an agent when the steps depend on what it finds.

## Conversations

Models remember nothing between calls. The application stores the messages, for example in DynamoDB, and sends the ones that matter with each request.

## Official documentation

- [Prompt versions](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html)
- [Structured outputs](https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html)
- [Deploying a flow](https://docs.aws.amazon.com/bedrock/latest/userguide/flows-deploy.html)
