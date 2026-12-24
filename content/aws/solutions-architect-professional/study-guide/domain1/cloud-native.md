---
title: Event-driven, serverless and container design
---

# Event-driven, serverless and container design

When one service calls another directly, a slow or broken service slows the next one down. Cloud-native designs loosen that link: services exchange events, keep state outside the compute, and scale separately. The exam asks which way fits.

**The rule:** find the one requirement that most options can't meet, such as order, replay or GPUs. Then choose the option that meets it with the least for your team to run.

## Moving events between services

An **event** is a record that something happened. Ask three questions: who receives it, must it stay in order, and will anyone need to read it again?

| Option | Choose it when | Watch out for |
|---|---|---|
| Amazon SQS queue | One group of workers shares the work | Standard queues can deliver twice and out of order |
| Amazon SNS topic | Every subscriber needs its own copy | Order needs a FIFO topic, not only a FIFO queue behind it |
| Kinesis data stream | Several consumers read a heavy stream, and may reread it | One partition key can use only one shard |
| EventBridge Custom Event Bus | Many accounts subscribe for themselves, or start from past events | One target per subscriber |
| EventBridge Custom Event Bus - Classic | Rules send events to targets by content | No order. Replay needs an archive |

FIFO means first in, first out. The two EventBridge buses have similar names but behave differently, so check which one the question means.

### Order has a scope

Order is kept inside a group, not across everything. The group is a message group ID in SQS and SNS FIFO, an event group ID on a Custom Event Bus, and a partition key in Kinesis. Choose the narrowest group that still needs order. A wide group forces unrelated work to wait in one line.

**Example.** A delivery company publishes parcel updates. The tracking page needs each parcel's updates in order. The email service doesn't care. A billing team in another account joins later and needs last month's events.

1. Only updates to the same parcel must stay in order, so the group is the parcel ID. A depot ID would put thousands of parcels in one line.
2. Billing needs past events in its own account. That points to a shared Custom Event Bus with enough retention.
3. Tracking uses a FIFO subscriber. Email uses an unordered one, which delivers in parallel.
4. Billing creates its own subscriber, with a starting position in the past.

An SNS FIFO topic with message archiving could also replay last month's events to billing. It keeps messages for up to 365 days. The bus is the better fit when many accounts manage their own subscribers.

### Duplicates are your job

FIFO features remove repeated sends only within five minutes. A consumer can also fail after doing the work and run again. Make consumers **idempotent**: handling the same event twice has the same result as once. Store a unique ID from the event and skip it if you see it again. Don't use a timestamp as the ID.

## Coordinating several steps

A workflow remembers which steps finished, so a failure doesn't restart everything.

- **Step Functions Standard:** coordinates many AWS services, and people can read the flow as a diagram. Runs up to a year.
- **Step Functions Express:** short, frequent work of up to five minutes. An asynchronous run can execute more than once, so its steps must be idempotent.
- **Lambda durable functions:** the workflow is ordinary code inside Lambda. It saves progress and can wait without paying for compute.

A durable function can last a year only when invoked asynchronously. A synchronous call stops at 30 minutes. So does a run started directly from SQS or Kinesis on standard Lambda.

## Choosing where containers run

First ask whether the company needs Kubernetes. If it does, stay with Amazon EKS. If it doesn't, Amazon ECS is usually less to operate. Then choose who runs the servers.

- **Fargate:** no servers to see. On EKS it can't run DaemonSets (one helper Pod on every node), privileged containers or GPUs. ECS tasks on Fargate can't use GPUs either.
- **EKS Auto Mode:** AWS creates, patches and replaces the nodes. GPUs and DaemonSets work, but you can't log in to a node.
- **ECS Managed Instances:** the similar idea for ECS, with GPUs available.
- **Nodes you manage:** only when you need control that the others don't give.

### Connecting the services

**ECS Service Connect** suits ECS services in one Region whose networks are already connected. **Amazon VPC Lattice** also covers EKS, Lambda and EC2, works across accounts with overlapping IP ranges, and can authorize callers with IAM.

## Keeping state out of the compute

Any copy of a stateless service can answer any request, because sessions live elsewhere. For one Region, a cache or DynamoDB table is enough. With two active Regions, ask **where writes happen**. DynamoDB global tables accept them in every replica. An ElastiCache global datastore accepts them only in its primary Region.

## Scaling the part that is short

- **Pods and nodes are separate.** The Horizontal Pod Autoscaler adds Pods. Something else must add nodes.
- **Queue workers** should scale on backlog per worker, not on queue length alone.
- **Lambda has three controls.** Reserved concurrency guarantees and caps a whole function. Maximum concurrency caps one SQS source. Provisioned concurrency only shortens cold starts.

## The front door

- **API Gateway REST API:** when you need API keys, limits per client, caching, AWS WAF or a private endpoint. An **HTTP API** costs less but has none of these.
- **API Gateway WebSocket API:** when the server must send without being asked. Permission is checked only on connecting. Connections last two hours at most, so clients must reconnect.
- **Application Load Balancer:** routes by path. A **Network Load Balancer** gives fixed IP addresses. You can put the second in front of the first.
- **CloudFront Functions:** small changes on viewer requests and responses. Use **Lambda@Edge** to read the request body, or to run only when CloudFront goes to the origin.

## Separating tenants

A tenant is one customer of a shared application. **Silo** gives each its own resources, **pool** shares them, and **bridge** mixes the two.

In a pool, separate the compute and the data. Lambda tenant isolation mode never reuses an execution environment for another tenant, but all tenants still share the function's role. Limit data access with temporary credentials for that tenant.

## How to recognize it

- **"In order for each customer"**: a FIFO group or partition key with that ID.
- **"New teams must read earlier events"**: retention and a starting position.
- **"One key, throttled writes"**: change the partition key. More shards won't help.
- **"Non-technical staff review the process"**: Step Functions.
- **"DaemonSet" or "GPU"** with no node patching: EKS Auto Mode, not Fargate.
- **"Overlapping CIDR ranges"** between services: VPC Lattice.
- **"Both Regions accept writes"**: DynamoDB global tables.
- **"Pods are Pending"**: node capacity is a likely cause.

Be suspicious of an option that adds capacity or permissions when the limit is how the service works.

## Official documentation

- [EventBridge Custom Event Bus](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-what-is.html)
- [SNS FIFO message delivery](https://docs.aws.amazon.com/sns/latest/dg/fifo-message-delivery.html)
- [SNS FIFO archiving and replay](https://docs.aws.amazon.com/sns/latest/dg/fifo-message-archiving-replay.html)
- [Kinesis Data Streams concepts](https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html)
- [Making operations idempotent](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_prevent_interaction_failure_idempotent.html)
- [Step Functions workflow types](https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html)
- [Durable functions or Step Functions](https://docs.aws.amazon.com/lambda/latest/dg/durable-step-functions.html)
- [Invoking durable functions](https://docs.aws.amazon.com/lambda/latest/dg/durable-invoking.html)
- [EKS on Fargate](https://docs.aws.amazon.com/eks/latest/userguide/fargate.html)
- [EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/automode.html)
- [ECS Managed Instances](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ManagedInstances.html)
- [Amazon VPC Lattice](https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html)
- [DynamoDB global tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html)
- [Lambda scaling with SQS](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html)
- [REST APIs and HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)
- [CloudFront Functions or Lambda@Edge](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html)
- [Lambda tenant isolation](https://docs.aws.amazon.com/lambda/latest/dg/tenant-isolation.html)
