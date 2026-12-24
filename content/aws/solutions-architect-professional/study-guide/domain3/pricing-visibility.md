---
title: Pricing models and cost visibility
---

# Pricing models and cost visibility

Two things make a bill too large: paying the wrong way for what you need, and not knowing who is spending.

**The rule:** size the workload first, commit to the part that never goes away, and choose a cost tool by what the reader must do with the answer.

## A discount is not a reservation

A discount lowers the price of what you run. A reservation makes sure you can start it. Most options do only one of these.

| Option | Lowers the price? | Holds capacity? | Choose it when |
|---|---|---|---|
| Compute Savings Plan | Yes, up to 66% | No | Usage is steady, but families, Regions, Fargate or Lambda may change |
| EC2 Instance Savings Plan | Yes, up to 72% | No | You will stay on one instance family in one Region |
| On-Demand Capacity Reservation | No | Yes, in one Availability Zone | Instances must start in a named zone |
| Capacity Block for ML | Has its own price, paid up front | Yes, for fixed dates | A GPU job has a known start and end |
| Spot Instances | Yes | No, AWS can interrupt them | Work can stop and restart |

SageMaker AI and databases have their own Savings Plans. Reserved Instances are an older commitment: zonal ones also hold capacity, Regional ones don't.

**Example.** You commit to $6 an hour, measured at discounted prices. In an hour with $4 of eligible usage, the other $2 is lost. In an hour with $9, the usage above $6 is billed at On-Demand rates. So commit to the level you always reach, not the average.

A Capacity Reservation is billed at the On-Demand rate even when empty, but a Savings Plan can discount it. Savings Plans don't apply to Spot Instances or Capacity Blocks.

You can lend idle reserved capacity to another account as an **interruptible** reservation. When you take it back, the borrower's instances are terminated after a two-minute notice.

In an organization, accounts share discounts by default. The management account can restrict that when a commitment must benefit only one group.

## Fix the size before you commit

A commitment to an oversized fleet locks in the waste. AWS Compute Optimizer suggests better sizes, but check what it can see:

- **Memory.** EC2 doesn't publish memory use. Install the CloudWatch agent, or connect a supported monitoring product. That connection doesn't cover Auto Scaling groups.
- **Time.** By default it looks back 14 days, so it can miss a monthly peak. You can choose 32 days at no extra charge. Only 93 days is paid.

Then match capacity to demand:

- **Scheduled scaling** suits times you know.
- **Predictive scaling** suits repeating patterns with slow startup. It only adds capacity.
- **Target tracking** reacts to a live metric, in both directions. Pair it with predictive scaling, so that something also scales in.

## Cheaper ways to run the same code

**Graviton** is the AWS processor family based on Arm. For Lambda, architecture is set per function, and the code, layers and extensions must all support arm64.

**Lambda Managed Instances** run your functions on EC2 instances that AWS manages. You pay EC2 prices plus a management fee. One environment can serve several requests at once, which suits steady traffic with long waits. Rarely used functions don't fit: by default, some instances keep running without traffic.

## Paying for AI requests

Amazon Bedrock sets the service tier per request:

- **Priority:** a higher price for faster responses, with no commitment.
- **Standard:** the default.
- **Flex:** cheaper and slower, for work that can wait.
- **Reserved:** fixed capacity for one or three months, billed even when idle.

**Batch inference** is also cheaper. It fits independent prompts, not an agent that needs each reply before its next step.

**Prompt caching** avoids paying full price for text you repeat. It matches from the start of the prompt, so put fixed text first and names or timestamps last. Check the lifetime too: it depends on the model, and for many the default is five minutes.

## Finding out who spent it

If each business unit has its own account, the account answers the question. Inside shared accounts, use **cost allocation tags**: resource tags that you activate for billing in the management account.

Activation normally works from now on. A **backfill** can reach up to 12 months back, but only for periods when the resource already had the tag.

### Making people tag

Three controls do three different jobs:

- A **service control policy** (SCP), a permission limit for accounts, can deny a create request with no tag.
- A **tag policy** checks the spelling and allowed values of a tag that is present. Its required-key check works in infrastructure as code tools, not for console or direct API calls.
- The **AWS Config** `required-tags` rule finds existing resources without the tag. It blocks nothing.

### Dividing a shared cost

A tag gives a whole resource to one owner. To divide it, ask whether use can be measured.

- **No measurement:** AWS Cost Categories groups costs by rules, and a **split charge** divides one group by an even, fixed or proportional share. The result stays on the cost category page and its CSV file.
- **Measured use:** split cost allocation data divides container costs, and shared NAT gateway costs once you attach a Networking Flexible Cost Allocation policy. The result goes to the Cost and Usage Report.
- **Shared Bedrock role:** a proxy can assume the role once per team with a **session tag**, a label that lasts for that session. Request metadata reaches only the logs, not the bill.

## Choosing the tool that shows or stops spend

- **Cost Explorer:** charts and forecasts.
- **Cost and Usage Report (CUR) 2.0:** line items in Amazon S3 for your own SQL. Create it in the management account to cover everyone.
- **Custom billing view:** a chosen part of the cost data that you can share with an account, even in another organization.
- **AWS Budgets:** a warning at an amount you set. Budget actions can also apply a policy or stop instances.
- **Cost Anomaly Detection:** a warning when spend is unusual, with no limit to set. It leaves out most AWS Marketplace products, so use a budget for those.

Ordinary budgets wait for billing data, which can lag by hours, so they are a slow brake. For Bedrock, an **AI cost budget** at account level tracks spend within minutes. It can block requests, then restore access in the next period. To block requests, it must be created in the management account.

## How to recognize it

- **"Must be able to launch" in a named zone**: a Capacity Reservation.
- **"GPUs for ten days next month"** on your own EC2 nodes: a Capacity Block.
- **"Month-end peak" and rejected size advice**: the lookback period or missing memory data.
- **"In proportion to spend"**: a split charge. **"By actual traffic"** or **"in the Cost and Usage Report"**: split cost allocation data.
- **"Run our own SQL"**: CUR. **"Two organizations in Cost Explorer"**: shared billing views.
- **"Unusual"**: anomaly detection. **"Above a fixed amount"**: a budget.

*Show*, *warn* and *stop* lead to different tools.

## Official documentation

- [Savings Plans types](https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html)
- [How Savings Plans apply to usage](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-applying.html)
- [Capacity Reservation pricing](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-reservations-pricing-billing.html)
- [Interruptible Capacity Reservations](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/interruptible-capacity-reservations.html)
- [Capacity Blocks for ML](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-blocks.html)
- [Compute Optimizer preferences](https://docs.aws.amazon.com/compute-optimizer/latest/ug/rightsizing-preferences.html)
- [Predictive scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-policy-overview.html)
- [Lambda Managed Instances](https://docs.aws.amazon.com/lambda/latest/dg/lambda-managed-instances.html)
- [Bedrock service tiers](https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html)
- [Bedrock prompt caching](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html)
- [Cost allocation tag backfill](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html)
- [Tag policy enforcement](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies-enforcement.html)
- [Split charges in cost categories](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html)
- [Cost allocation for NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/networking-flex-cost-allocation-natgw.html)
- [Bedrock costs by IAM principal](https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-iam-principal-tracking.html)
- [Billing views](https://docs.aws.amazon.com/cost-management/latest/userguide/billing-view.html)
- [Blocking Bedrock requests with a budget](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-action-block-bedrock.html)
- [Cost Anomaly Detection](https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html)
