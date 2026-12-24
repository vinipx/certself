---
title: Decoupling and event-driven design
---

# Decoupling and event-driven design

A web shop calls its payment, stock and email services one after another. If email is slow, the customer waits. If stock is down, the order fails. The parts are tightly coupled: each one needs all the others to be up and fast at the same moment.

**The rule: if the sender doesn't need the result now, hand the work to a managed service and move on.** Which service depends on who must receive the message, and what happens if they aren't ready.

## Match the service to the message

| Service | What it does | Choose it when |
|---|---|---|
| Amazon SQS | Holds messages in a queue until a worker collects them | One group of workers must catch up at its own pace |
| Amazon SNS | Pushes a copy of each message to every subscriber of a topic | Several receivers need the same message |
| Amazon EventBridge | Routes events by their content through an event bus | Events come from AWS services or software partners and go to different targets |
| AWS Step Functions | Runs steps in order, with branches, retries and waits | A process has several steps and someone must know where it stands |
| Amazon MQ | Runs a managed ActiveMQ or RabbitMQ broker | An existing app speaks AMQP, MQTT or STOMP and its messaging code can't change |

EventBridge Pipes is a separate feature: it connects one source to one target.

## Example: one order, three services

Payment, stock and email all need every order, and any of them may be offline for an hour.

1. The shop publishes the order once, to an SNS topic.
2. Payment, stock and email each have their own SQS queue, subscribed to that topic.
3. Stock goes down. Its messages wait in its queue while the other two carry on.
4. Stock returns and works through its backlog.

This is called **fan-out**. The topic makes the copies and the queues keep them. With one shared queue, the services would compete, and each order would reach only one of them. With a topic alone, nothing would store the messages until stock came back.

## What happens to a message in SQS

Receiving a message doesn't remove it. SQS hides it for a period called the **visibility timeout**, and the worker must delete it when the work is done. If the timeout ends first, the message reappears and another worker picks it up.

- **Jobs run twice while the first worker is healthy:** the timeout is shorter than the job. Raise it, or have the worker extend it.
- **The same message fails again and again:** attach a **dead-letter queue**, which receives messages after a set number of failed tries so you can examine them.
- **Order matters:** use a FIFO (first in, first out) queue. It keeps order within each **message group**. With the account ID as the group, each account stays in order while many accounts are processed in parallel.

A standard queue can deliver a message more than once, so make the work **idempotent**: doing it twice has the same effect as doing it once.

## APIs and long work

Amazon API Gateway puts a managed front door on your backend. Someone is waiting behind each request, so long work doesn't belong there. By default, a REST API stops waiting for the backend after 29 seconds.

If a report takes many minutes, let API Gateway place the request straight onto an SQS queue and return a tracking ID. Workers build the report and save it, and the client fetches it later.

If the backend must send updates without being asked, as in live chat, use a WebSocket API, which keeps a two-way connection open.

## Serverless compute without surprises

AWS Lambda runs your code in short-lived environments that it creates and removes for you.

- **Keep data outside the function**, in Amazon DynamoDB or Amazon S3. The next request may run in a different environment.
- **Slow first responses** are cold starts: the time to prepare a new environment. *Provisioned* concurrency prepares environments in advance. *Reserved* concurrency only guarantees and caps how many can run.
- **Work that computes for hours without a break** doesn't fit in one invocation. Run it as a container on AWS Fargate, which also has no servers to manage. AWS pages currently disagree on Lambda's maximum (the Lambda guide says 30 minutes, or 90 for some invocations on Lambda Managed Instances, and a decision guide says 15), but many hours is beyond all of them.

## Workflows that wait

Step Functions has two workflow types, and you can't switch after creation. **Standard** runs for up to a year and can pause until a person approves. **Express** is for high-volume work that ends within five minutes, and it can't wait for that kind of callback. A payment that may wait days for approval needs Standard.

## When the rule doesn't hold

- **The caller needs the answer now.** A queue in front of a product lookup only adds delay. If many callers ask the same thing and slightly old data is fine, turn on caching in the REST API.
- **The slow side never catches up.** A queue absorbs bursts, not a permanent shortage. Add workers based on the backlog each one has, not on CPU, which can stay low when workers wait on another system.
- **The queue outlives its limit.** SQS keeps messages for 14 days at most, so it isn't a permanent store.

## How to recognize it

- **"Bursts", "must not be lost", "can be processed later":** SQS.
- **"Each service must receive every event" and "may be offline":** SNS with one SQS queue per service.
- **"SaaS partner" (software as a service) and "route by content":** EventBridge.
- **"Processed twice" with no failure mentioned:** visibility timeout.
- **"In order for each customer":** FIFO, with the customer as the message group.
- **"Human approval" or "days":** a Standard workflow, not Express. Lambda durable functions can also wait this long.
- **"Without changing the messaging code":** Amazon MQ.

EventBridge's newer Custom Event Bus can also keep events and deliver them in order. The Classic bus doesn't do either by itself.

When two options remain, ask what happens to a message while its receiver is down. The better design can say where it waits.

## Official documentation

- [Amazon SQS, Amazon SNS, or EventBridge?](https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html)
- [What is Amazon EventBridge?](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html)
- [What is Amazon MQ?](https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/welcome.html)
- [Fan-out from SNS to SQS queues](https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html)
- [SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)
- [SQS dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)
- [SQS message groups](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html)
- [API Gateway integrations with AWS services](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html)
- [API Gateway quotas for REST APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html)
- [Lambda concurrency](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html)
- [Lambda function timeout](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html)
- [AWS Fargate or AWS Lambda?](https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html)
- [Choosing a Step Functions workflow type](https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html)
- [Scaling workers on an SQS queue](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html)
