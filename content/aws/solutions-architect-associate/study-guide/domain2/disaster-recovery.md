---
title: Disaster recovery and backup
---

# Disaster recovery and backup

An online shop runs in one AWS Region. Two things can go badly wrong. The Region can become unavailable, or a faulty release can delete the orders. A second copy of the shop helps with the first problem. Only a backup from before the mistake helps with the second.

**The rule: ask the business how much data and how much time it can lose, then choose the cheapest design that meets both limits.**

## Two numbers decide the design

- **Recovery point objective (RPO):** the most data you can lose, measured as time. An RPO of 15 minutes means the last usable copy is never more than 15 minutes old.
- **Recovery time objective (RTO):** the longest acceptable wait between the interruption and working service.

RPO looks back from the disaster. RTO looks forward from it.

RPO tells you how to copy data: scheduled backups for hours, continuous replication for minutes or seconds. RTO tells you how much must already be running in the recovery Region.

## The four strategies

| Strategy | Ready in the recovery Region | Typical RPO | Typical RTO |
|---|---|---|---|
| Backup and restore | Backups only | Hours | Up to a day |
| Pilot light | Live data, with application servers off | Minutes | Tens of minutes |
| Warm standby | A small copy of everything, running | Seconds | Minutes |
| Multi-site active-active | A full site, already serving users | Near zero | Near zero |

Cost rises with each row. The two in the middle are easy to confuse, so ask: **could the second Region answer a request right now?** A pilot light can't until its servers start. A warm standby can, at reduced capacity.

## Example: 45 minutes to recover

An order system uses EC2 servers and an RDS for MySQL database. The business accepts a few minutes of lost data and 45 minutes of downtime.

- **Nightly backups** miss the RPO: a day of orders could be gone.
- **Warm standby** meets both limits, but pays all day for servers that a 45-minute RTO doesn't require.
- **Pilot light** fits. A read replica in the second Region keeps the data fresh. Server images (AMIs) and templates wait there, unused.

In a disaster, the team promotes the replica to a standalone database, launches the servers and redirects users.

Replication to another Region usually runs slightly behind, and that delay is the data you would lose. For this design, watch the `ReplicaLag` metric and set the alarm below the RPO.

## Choose a database for the second Region

- **RDS cross-Region read replica:** must be promoted before it accepts writes.
- **Aurora Global Database:** one Region writes, and the others only read. After an outage, a failover promotes a secondary Region. Typically, that loses seconds of data and takes minutes. *Switchover* is a different operation, for planned moves between healthy clusters.
- **DynamoDB global tables:** every Region accepts reads and writes, so there is nothing to promote. In the default mode, the last write to an item wins.

## Copies are not backups

A replica copies mistakes too. If a release deletes rows at 14:10, a Multi-AZ standby loses them at once, and a read replica soon after. Every strategy also needs a way back to an earlier moment:

- **RDS:** point-in-time recovery restores to a chosen time within the backup retention period. It always creates a new DB instance.
- **DynamoDB:** point-in-time recovery reaches back up to 35 days, into a new table.
- **Amazon S3:** versioning keeps earlier versions of each object. It is off by default.
- **Amazon EBS:** a snapshot can become a new volume in any Availability Zone of the Region. AWS doesn't take snapshots for you automatically.

To cover several services with one schedule, use **AWS Backup**. A backup plan can select resources by tag and copy the backups to another Region or account.

For S3 data in a second Region, Cross-Region Replication copies new objects only. Run S3 Batch Replication once for the objects that were already there.

## Make the recovery Region usable

Data alone doesn't bring a system back.

- **Infrastructure:** define it in AWS CloudFormation, and use StackSets to deploy the same template to both Regions. Drift detection shows changes made by hand.
- **Images and limits:** copy AMIs ahead of time. Check service quotas in the recovery Region against full production load.
- **Proof:** restore a backup on a schedule, check the data, and compare the time taken with the RTO.

## Send users to the healthy side

Amazon Route 53 **failover routing** sends everyone to the primary while it is healthy, and to the secondary when it isn't. Two details break it:

- An alias record that points to a load balancer needs *Evaluate Target Health* set to Yes, or a health check. With neither, Route 53 always treats it as healthy.
- DNS answers are remembered for their time to live (TTL). A long TTL keeps users on the failed side.

AWS Global Accelerator avoids the DNS wait: its IP addresses stay the same while new connections go to a healthy endpoint.

## When the rule doesn't hold

- **Only one zone must be survivable.** Use several Availability Zones in one Region. A second Region adds cost without being asked for. The reverse also matters: Multi-AZ doesn't protect against losing the Region.
- **The servers can't be changed or rebuilt from templates.** AWS Elastic Disaster Recovery copies whole servers, disk block by disk block, from a data center or a cloud. It launches full-size ones only for a drill or a real recovery.

## How to recognize it

- **"Lose no more than 15 minutes of data":** RPO. **"Back online within an hour":** RTO.
- **"Lowest cost", with hours for both:** backup and restore.
- **RPO in minutes, RTO in tens of minutes:** pilot light.
- **"Must serve requests immediately, at reduced capacity":** warm standby.
- **"Write in both Regions" and "key-value":** DynamoDB global tables.
- **"Relational", "another Region" and "seconds of data":** Aurora Global Database.
- **"Deleted", "corrupted" or "faulty release":** point-in-time recovery, not failover.

When two options meet both numbers, the cheaper one wins, unless the question asks for something more.

## Official documentation

- [Recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html)
- [Choosing a recovery strategy](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html)
- [Disaster recovery options in the cloud](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)
- [Testing recovery from backups](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp04.html)
- [What is AWS Backup?](https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html)
- [RDS point-in-time recovery](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)
- [Monitoring RDS read replication](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Monitoring.html)
- [Disaster recovery with Aurora Global Database](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html)
- [DynamoDB global tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html)
- [DynamoDB point-in-time recovery](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Point-in-time-recovery.html)
- [Amazon EBS snapshots](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html)
- [S3 replication](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html)
- [S3 Versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)
- [Service quotas across Regions](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel01-bp02.html)
- [Managing drift at the recovery site](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp04.html)
- [Copying an AMI](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/CopyingAMIs.html)
- [CloudFormation StackSets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html)
- [Route 53 failover types](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-types.html)
- [How Route 53 chooses healthy records](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-how-route-53-chooses-records.html)
- [DNS best practices, including TTL](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html)
- [How Global Accelerator works](https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html)
- [What is Elastic Disaster Recovery?](https://docs.aws.amazon.com/drs/latest/userguide/what-is-drs.html)
