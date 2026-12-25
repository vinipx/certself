---
title: Integration patterns
---

# Integration patterns

**The rule:** never let a slow model make another system slow.

## Choose the delivery

| Situation | Pattern |
|---|---|
| A person watches the answer appear | Streaming, with every step on the way streaming too |
| Another system sent an event | EventBridge or SQS, then a function |
| Thousands of files | A Map state in Distributed mode, or batch inference |
| A person must approve | A Step Functions callback with a task token |

API Gateway waits for the whole response by default, for up to 29 seconds unless you raise the limit. On a REST API with a proxy integration, the response transfer mode `STREAM` passes on parts as they arrive, for up to 15 minutes.

## Step Functions details

- **Standard** workflows support callbacks and long waits. **Express** workflows end after five minutes and support only the request response pattern.
- **Inline** Map runs up to 40 items at once. **Distributed** Map runs up to 10,000 child workflows. Set it lower to stay within the model's quota.

## Queues and failures

When one message in a batch fails, Lambda retries the whole batch. A **partial batch response** returns only the failed ones. SQS can still deliver a message twice, so make the work safe to repeat. Messages that keep failing go to a dead-letter queue.

## Read the error before you retry

| Error | Meaning | Response |
|---|---|---|
| `ThrottlingException` | You went over a quota | Backoff and jitter, then a higher quota |
| `ServiceUnavailable` | The service is short of capacity | Backoff, or another Region |
| `ValidationException` | The request is wrong | Change the request |
| `AccessDeniedException` | Permission is missing | Fix the role or policy |

## Route and control

- **Routing** sends easy questions to a small model and hard ones to a large model. Bedrock intelligent prompt routing does this within one model family.
- A **gateway** in front of all models checks identity, sets limits for each team and logs use. Block direct access, or teams can go around it.

## Official documentation

- [Streaming through API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html)
- [Service integration patterns](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html)
- [Bedrock API error codes](https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html)
