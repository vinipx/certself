---
title: High availability and scaling
---

# High availability and scaling

An online shop runs on servers in two data centers. One loses power. The database fails over as planned, but the shop still goes down: the surviving servers can't carry all the traffic, and their only route to the internet went through the failed site.

High availability means that users barely notice when a part fails. An **Availability Zone** is one or more separate data centers within a Region, so the usual question is what happens when a whole zone goes.

**The rule: for every part of the design, ask what takes over if it fails, and whether that is already running.** Anything with no answer is a single point of failure.

## Remove the single points of failure

| What can fail | Design that survives | What catches people out |
|---|---|---|
| The web process on a server | Auto Scaling group with load balancer health checks turned on | By default, the group ignores the load balancer's results |
| A zone holding your servers | Servers in several zones, with spare capacity already running | Replacements may not launch during a large outage |
| A zone holding a NAT gateway (the way out to the internet for private subnets) | One zonal NAT gateway per zone, with each private subnet routed to its own | More gateways don't help if every route table points to the first |
| The database server | RDS Multi-AZ, which keeps a standby in another zone | The standby in a Multi-AZ DB *instance* serves no reads |
| A whole Region | Route 53 failover routing or AWS Global Accelerator | Some devices keep old DNS answers for a long time |

The group's default checks look at the machine, not the web process. Load balancer health checks are the usual fix. EC2 also has opt-in *application status checks*, which send web requests to each server, and the group replaces a server that fails them.

A newer *regional* NAT gateway covers all your zones by itself, so check which kind a question describes.

## Example: how many servers are enough?

Six servers must always be serving, even if a zone fails.

- **Six servers, two in each of three zones:** a zone fails and four remain. Auto Scaling tries to launch two more, but that takes time and may not succeed.
- **Nine servers, three in each of three zones:** a zone fails and six remain. Nothing has to launch.
- **Twelve servers, six in each of two zones:** this works but costs more. More zones mean less spare capacity.

Nine is the cheapest of the three that meets the requirement. AWS calls this **static stability**: the system keeps working through a failure without having to change anything first.

## Make servers replaceable

Scaling out means adding servers, and it only works if any server can handle any request. Such servers are **stateless**. Keep sessions in a shared store, such as ElastiCache or DynamoDB, and keep uploaded files in Amazon S3. Sticky sessions, which send a user back to the same server, don't solve this: if that server is lost, so is the session.

Replaceable servers also make updates safer. With **immutable infrastructure**, you never patch a running server. You build a new machine image (AMI), put it in a new launch template version, and let an **instance refresh** replace the servers in the group. Changing the template alone does nothing to servers already running.

## Send traffic to the right place

- **Application Load Balancer (ALB):** reads HTTP requests, so it can route `/orders` and `/images` to different services.
- **Network Load Balancer (NLB):** forwards TCP, UDP and TLS traffic by protocol and port. It can't see the path, but it has a static IP address in each zone.

For containers, first choose the orchestrator, the service that starts and places them. Amazon ECS is AWS's own and takes less work to run. Amazon EKS suits teams that already use Kubernetes or need to stay portable. AWS Fargate isn't a third orchestrator: it runs containers for either one, with no servers to manage.

## Scale on the right signal

- **Target tracking** holds a metric near a value, like a thermostat. It reacts after load changes.
- **Scheduled scaling** acts at times you set, and you maintain the schedule.
- **Predictive scaling** learns repeating patterns and adds capacity from an hourly forecast. By default it acts at the start of each hour, so for slow-starting servers, use its pre-launch setting to begin earlier. It never removes capacity, so pair it with target tracking.

Choose the metric that matches the promise. If queued messages must be processed within a set time, track the backlog per worker, not CPU.

## Shorten a failover

A Multi-AZ DB instance typically fails over in 60 to 120 seconds. A Multi-AZ DB cluster typically takes under 35 and has two readable standbys.

Applications that hold on to old connections or DNS answers stay broken for longer. **Amazon RDS Proxy** sits between the application and the database, keeps idle connections open, and connects to the new primary. A transaction in progress is still cancelled.

Across Regions, Route 53 changes the DNS answer, which clients must then look up again. Global Accelerator gives clients two fixed IP addresses and sends new connections to a healthy Region with no DNS change.

## Check that the standby can grow

Moving all traffic to a standby Region can fail in two ways:

- **Service quotas** limit how much you may launch. Most apply per Region, so an increase in your main Region doesn't carry over. Raise the standby's quotas to peak production levels in advance.
- **Capacity** is whether AWS has the servers available at that moment. On-Demand Capacity Reservations hold it for you. Savings Plans only lower the price.

## When the rule doesn't hold

- **Only one copy may run.** Some older applications can't run twice. Use an Auto Scaling group with a size of exactly one across two zones, and keep the files on a Regional Amazon EFS file system. Expect a short outage.
- **A short outage is acceptable.** Idle capacity costs money. If the business can wait for replacements, run fewer servers.
- **Recovery isn't always a move.** EC2 automatic recovery keeps an instance in the same zone, so it doesn't help when the zone is down.

## How to recognize it

- **"Marked unhealthy, but never replaced":** turn on load balancer health checks for the group.
- **"Must keep full capacity if a zone fails":** count the servers left after removing one zone.
- **"Same time every weekday" and "slow to start":** predictive scaling with pre-launch. If the team will maintain times, scheduled scaling also fits.
- **"Fixed IP addresses" or "clients cache DNS":** Global Accelerator, not Route 53.
- **"Failover in under a minute" and "reporting queries":** Multi-AZ DB cluster.
- **"Servers have drifted apart" or "quick rollback":** new image and instance refresh.
- **"Which service slows this request?":** AWS X-Ray, which traces one request across services.

When two options remain, prefer the one that has less to do after the failure starts.

## Official documentation

- [Well-Architected: static stability](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp05.html)
- [Well-Architected: stateless systems](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp06.html)
- [Well-Architected: immutable infrastructure](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp04.html)
- [Well-Architected: quotas across accounts and Regions](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel01-bp02.html)
- [Auto Scaling health checks](https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-checks-overview.html)
- [Application status checks with Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/use-application-status-checks-auto-scaling-group.html)
- [How predictive scaling works](https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-policy-overview.html)
- [Predictive scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html)
- [Scaling workers on an SQS queue](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html)
- [Instance refresh](https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-overview.html)
- [Application Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html)
- [Network Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html)
- [Choosing an AWS container service](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html)
- [NAT gateway basics](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html)
- [Regional NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html)
- [Failover of a Multi-AZ DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html)
- [Failover of a Multi-AZ DB cluster](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts-failover.html)
- [How RDS Proxy works](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html)
- [Route 53 failover types](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-types.html)
- [How Global Accelerator works](https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html)
- [On-Demand Capacity Reservations](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html)
- [EC2 instance recovery](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html)
- [Amazon EFS features](https://docs.aws.amazon.com/efs/latest/ug/features.html)
- [What is AWS X-Ray?](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html)
