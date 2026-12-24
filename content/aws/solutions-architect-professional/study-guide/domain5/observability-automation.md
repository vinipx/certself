---
title: Observability and automation
---

# Observability and automation

A system can report "healthy" while customers suffer, and an automated fix can spread a mistake faster than a person could. This page covers both sides: noticing the right problem, and repairing it without making it worse.

**The rule:** measure what the customer feels, act on the cause, and give every automatic action a limit.

## Choosing what to watch

Most Amazon CloudWatch features answer one question well. Start from the question.

| You need to know | Choose | Its limit |
|---|---|---|
| Does this flow work, even when nobody is using it? | Synthetics canary, a scripted test on a schedule | Tests only the steps you script |
| What do real visitors experience? | RUM (real user monitoring) | No visitors, no data |
| Which service slowed requests down? | Tracing with AWS X-Ray | Usually keeps a sample of requests |
| What happened to one particular request? | Transaction Search | You must send every span, not a sample |
| Are we keeping our promise to customers? | Service level objective (SLO) | Only as good as the measure behind it |
| Are the AI agent's answers any good? | AgentCore evaluations | Online evaluation scores a sample of sessions |

A **trace** follows one request through many services. Each step in it is a **span**. To record them in new applications, use OpenTelemetry, an open standard that works with many tools. The X-Ray service continues, but its own SDKs and daemon now get security fixes only.

A canary inside a VPC without internet access needs endpoints for CloudWatch and Amazon S3, or its results can't get out.

## Seeing many accounts at once

Ask whether people need to **view** the data or you need to **keep a copy** of it.

- **View together in one Region:** cross-account observability. Source accounts link to a monitoring account. Log and metric data stays in the source accounts.
- **View metrics and traces across Regions:** the cross-account, cross-Region console.
- **Keep a copy in a central account:** centralization rules. They work only inside one organization and copy only new data.
- **Send logs outside the organization, or into another system:** subscription filters.

## Alerting on the promise

An SLO states a goal, such as 99.9% of requests succeeding in 30 days. The remaining 0.1% is the **error budget**. The **burn rate** says how fast you are spending it: the current error rate divided by the error rate that the goal allows.

**Example.** The goal is 99.9% over 30 days, and 0.5% of requests now fail. The burn rate is 0.5 ÷ 0.1 = 5. With steady traffic, a full budget would last 30 ÷ 5 = 6 days. Someone should act today. At a burn rate of 0.5, nobody needs waking.

Match the SLO to the wording of the promise. A **request-based** SLO counts requests. A **period-based** one counts good stretches of time, so a quiet minute weighs as much as a busy one.

To cut noise, use a **composite alarm**, which combines the states of other alarms. It can notify people or invoke a Lambda function, but it can't scale a group. Keep scaling on the metric alarms underneath. Don't use a mute rule there either: it stops all of an alarm's actions, scaling included.

## Watching AI workloads

Latency and error rate tell you whether a model answered. They can't tell you whether the answer was right. You need both kinds of check.

- **Speed of a streamed answer:** time to first token shows the wait before text appears. Total latency also grows with the length of the answer.
- **Agent quality:** online evaluation follows live traffic. On-demand evaluation checks traces you pick, and batch evaluation checks many sessions, for example before a release.
- **Predictive models:** **data drift** means the inputs no longer look like the training data. You can detect it at once. Accuracy needs the real outcomes, which may arrive much later.

Drift is a warning, not proof that accuracy fell.

## Scaling and replacing

Choose a scaling policy by how the load behaves:

- **Changes unpredictably:** target tracking on a measure that falls as you add capacity. For queue workers, that is backlog per instance.
- **Repeats daily or weekly:** predictive scaling. It adds capacity ahead of time but never removes it, so pair it with a dynamic policy.
- **Known date:** scheduled scaling.

Replacement repairs only what a new instance would fix. So the health check that triggers it should test the instance, not a shared database. Otherwise a short database fault makes Auto Scaling replace good servers. Watch the database with its own alarm.

The reverse mistake is a check that is too shallow. EC2 status checks can pass while the web process hangs.

## When a dependency fails

- **Brief fault:** retry with **exponential backoff** (longer waits each time), **jitter** (random variation, so clients don't return together) and a maximum number of attempts.
- **Long outage:** use a **circuit breaker**. It stops calling the broken service, returns a fallback at once, and tests now and then whether the service is back.

Retry at one layer only. If three layers each make three attempts, one request can become 27 calls. Retry only operations that are **idempotent**, meaning that repeating them changes nothing further.

## Automating changes safely

A **runbook** in AWS Systems Manager Automation is a set of steps that runs under its own role, so engineers don't need direct permissions on the resources. Each safeguard answers a different worry:

- **Too much changes at once:** limit concurrency.
- **Runs fail:** set an error threshold.
- **Runs succeed but customers suffer:** attach a CloudWatch alarm.
- **A step needs human judgment:** add an approval step. It doesn't work in runs across many accounts and Regions.

Stopping isn't undoing. A threshold or an alarm halts the rollout, but instances already changed stay changed unless the runbook has steps to undo it.

For patches, ask how long the server lives. **Long-lived servers** get a patch policy across accounts. **Auto Scaling instances** get a new machine image and an instance refresh, because every replacement starts from the image.

Quotas split the same way. A **request template** asks for higher quotas in new accounts. **Automatic Management** watches existing accounts and can request increases as usage grows.

Three names are closed to new customers: Incident Manager, Change Manager and SageMaker Model Monitor. If the company has never used them, look for another answer.

## How to recognize it

- **"Before the first user notices"**: a canary, not RUM.
- **"Any order, including successful ones"**: Transaction Search, not a higher sampling rate.
- **"All metrics look normal, but answers are wrong"**: evaluate quality.
- **"Percentage of requests"**: a request-based SLO.
- **"Every instance was replaced when the database failed over"**: the health check tests too much.
- **"The automation reported success, but latency rose"**: a CloudWatch alarm on the run.

When two options both work, check what each one does when it goes wrong.

## Official documentation

- [Cross-account monitoring methods](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Cross-Account-Methods.html)
- [Transaction Search](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Transaction-Search.html)
- [Moving from X-Ray SDKs to OpenTelemetry](https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html)
- [Canaries in a VPC](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html)
- [Service level objectives](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html)
- [Composite alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-combining.html)
- [AgentCore evaluation types](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations-types.html)
- [Predictive scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-policy-overview.html)
- [Auto Scaling health checks](https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html)
- [Controlling retries](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.html)
- [Circuit breaker pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html)
- [Automation rate controls](https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-scale-controls.html)
- [Automation and CloudWatch alarms](https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-cw-alarm-monitoring.html)
- [Patch policies](https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-policies.html)
- [Service Quotas Automatic Management](https://docs.aws.amazon.com/servicequotas/latest/userguide/automatic-management.html)
