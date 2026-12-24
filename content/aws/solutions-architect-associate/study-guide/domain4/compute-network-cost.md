---
title: Compute and network costs
---

# Compute and network costs

Most wasted compute money goes on servers that are too big, idle, or bought the wrong way. Network waste is harder to see: the design works, but traffic takes a path that charges for every gigabyte.

**The rule: stop paying for what you don't use, then get a discount on what is left. For traffic, choose the path with the fewest charges that still meets the requirements.**

## Cut the usage first

- **Right size.** AWS Compute Optimizer studies how your instances are used and recommends better sizes. You must opt in first.
- **See who spends what.** Tag each project's resources, then activate the tag for cost allocation. AWS Budgets can then warn you when that project's forecast passes its limit.
- **Match the instance family to the scarce resource.** An in-memory cache needs a memory optimized instance. On a compute optimized one, you would pay for processors you don't use.
- **Follow the demand.** For a stateless application (one that keeps no user data on the server), run small instances in an Auto Scaling group. Target tracking suits unpredictable load. Scheduled scaling suits load you can predict.
- **Switch off idle environments.** If an application is slow to load its data into memory, hibernate the instance instead of stopping it. A stop erases memory, while hibernation saves it to the disk. You still pay for that disk, and hibernation must be enabled at launch.
- **Pay per run for rare, short work.** AWS Lambda charges for requests and run time. A service that is always on in AWS Fargate, which runs containers without servers to manage, charges for its processors and memory even when no requests arrive.

## Then choose how to pay

On-Demand is the full price with no commitment. The other options trade something for a discount or a guarantee.

| Option | Fits | What you give up |
|---|---|---|
| Spot Instances | Flexible work that can be interrupted | AWS can take the instance back with two minutes' notice |
| Compute Savings Plan | Steady use that may move between instance families, Regions, Fargate or Lambda | You commit to an hourly amount for one or three years |
| EC2 Instance Savings Plan | Steady use of one instance family in one Region | The same commitment with less freedom, for a higher maximum discount |
| Reserved Instances | Steady use of EC2 with known settings | A one- or three-year commitment that covers only EC2 |
| On-Demand Capacity Reservation | Capacity that must be there in one Availability Zone | No discount, and you pay even if you don't use it |

Combine them. One Auto Scaling group can run a steady base on On-Demand Instances, discounted by a Savings Plan, and add Spot Instances for the rest. Savings Plans don't apply to Spot.

## Example: a development server

A team uses a server eight hours a day, five days a week. It runs all the time, which is 168 hours a week. Someone suggests a three-year commitment.

- **Keep it running with a Savings Plan.** Even at the highest advertised EC2 discount, 72%, the bill equals about 47 full-price hours.
- **Stop it outside working hours.** The bill is 40 full-price hours, with no commitment.

Switching it off wins. Disk storage is charged either way. If the business also accepts an outage, the environment can run in one Availability Zone (a separate group of data centers) instead of three.

## Follow the gigabyte

Data coming in from the internet is free. Data going out is charged. Inside a Region, the path decides:

- **Between Availability Zones:** EC2 traffic costs $0.01 per GB in each direction. Sending 10,000 GB a month across zones therefore costs about $200. Traffic that stays in one zone, over private addresses, is free.
- **From private subnets to S3 or DynamoDB:** use a gateway endpoint, which adds a route inside your network at no additional charge. A NAT gateway, which gives private subnets a way out to the internet, charges per hour and per GB.
- **Between two VPCs (private networks):** use VPC peering. Its traffic is free while it stays within one Availability Zone. A transit gateway charges for each attachment and each GB. It earns that cost when many networks must connect.
- **Many small web services:** share one Application Load Balancer and route by host name or path. Each extra load balancer adds its own hourly charge.
- **Names that point to a load balancer:** use an alias record in Route 53, the AWS DNS service. Those queries are free, while CNAME queries are charged.

For links to your own building, start with how much data moves and for how long. A Site-to-Site VPN uses your internet line and suits small or temporary needs. If one standard tunnel (up to 1.25 Gbps) is too small, a transit gateway can spread traffic over several VPN connections with dynamic routing. The transit gateway charges for each GB, so this fits short transfers better than constant ones. AWS Direct Connect, a private line, charges for every hour that you keep the port, plus data going out. It suits large, steady volumes.

## When the rule doesn't hold

- **The cheap path can be fragile.** One zonal NAT gateway shared by three zones saves hourly charges, but if its zone fails, all three lose internet access. That can be fine for testing and wrong for production. A regional NAT gateway avoids this weakness, because it expands across zones by itself.
- **Lambda isn't always cheaper.** Its cost grows with each request. For busy, constant traffic, Fargate is often cheaper.
- **Throttling can lose work.** Rejecting extra requests protects a small backend only if clients can try again. If they can't, put them in an Amazon SQS queue and process them at a steady rate.
- **Some work can't move.** If data must be processed inside a factory, AWS Outposts puts AWS hardware there.

## How to recognize it

- **"Can be interrupted" or "can restart":** Spot Instances.
- **"Steady" and "may move to Fargate or Lambda":** Compute Savings Plan.
- **"Guaranteed capacity" in one zone:** Capacity Reservation. For a discount too, add a Savings Plan.
- **"Only used in office hours":** a schedule, not a commitment.
- **"Private subnets", "S3" and a high NAT bill:** gateway endpoint.
- **"Two VPCs" and "lowest cost":** peering. "Dozens of VPCs" points to a transit gateway.

Rule out any cheap option that breaks a stated limit on downtime, data loss or delay.

## Official documentation

- [Savings Plans types](https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html)
- [Spot Instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html)
- [On-Demand Capacity Reservations](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html)
- [Hibernate an EC2 instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html)
- [Fargate or Lambda decision guide](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/fargate-or-lambda.html)
- [EC2 pricing, including data transfer](https://aws.amazon.com/ec2/pricing/on-demand/)
- [NAT gateway pricing](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html)
- [Regional NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html)
- [VPC peering](https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html)
- [Alias and non-alias records](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html)
