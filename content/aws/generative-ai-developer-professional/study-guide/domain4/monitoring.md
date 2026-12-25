---
title: Monitoring
---

# Monitoring

**The rule:** a metric tells you that something changed. A trace tells you where.

## Read two latency metrics together

| `TimeToFirstToken` | `InvocationLatency` | Likely cause |
|---|---|---|
| Same | Higher | Longer answers, or slower generation |
| Higher | Higher | Longer prompts, or a wait before the start |

`TimeToFirstToken` exists only for streaming calls. Compare it with `InputTokenCount` and `OutputTokenCount` to confirm the cause.

## Hear about problems early

- **CloudWatch anomaly detection** on token counts notices a loop or an attack early.
- **AWS Cost Anomaly Detection** works on billing data, which arrives hours later. Use it as a second check.
- A dashboard helps only when someone is looking at it.

## Follow one request

**AgentCore Observability** sends traces to CloudWatch in the OpenTelemetry format: each model call, each tool, its inputs, time and errors. Turn on CloudWatch Transaction Search first, or you see metrics but no traces. Compare tools by error rate and time, and look for runs with far more steps than usual.

## Search the text

With invocation logging sent to CloudWatch Logs, Logs Insights can search prompts and responses. This is how you find the prompt behind a bad answer.

## Watch the search as well

Track the time of vector queries, failed sync jobs and how old the content is. A slowly aging index gives answers that sound right and are out of date.

## Official documentation

- [CloudWatch metrics for Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html)
- [AgentCore Observability](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html)
