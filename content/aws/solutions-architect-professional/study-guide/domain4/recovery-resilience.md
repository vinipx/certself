---
title: Disaster recovery and resilience
---

# Disaster recovery and resilience

You can't afford to protect every system against everything. So decide what kind of failure you are designing for, how much it may cost the business, and who starts the recovery.

**The rule:** name the failure first, then choose the cheapest design that meets both recovery numbers.

## Name the failure first

Each defense works against one kind of failure and does little for the others.

- **A server or an Availability Zone fails.** Run in several zones, with spare capacity already running.
- **A Region is unavailable.** Keep data, and perhaps a running copy, in a second Region.
- **Data is deleted or corrupted.** Restore from a point-in-time backup. Replication copies the damage too.
- **An attacker controls the account.** Keep backups that can't be deleted and can be reached from outside that account.
- **A bad release or a harmful request.** Every copy runs the same code, so more zones or Regions don't help. Split the service into **cells**: independent copies that share no state, each serving some of the customers. Release to one cell at a time.

## Choose a recovery strategy

The recovery point objective (RPO) is how much recent data you may lose. The recovery time objective (RTO) is how long recovery may take. The figures below are what AWS says each strategy typically reaches.

| Strategy | What waits in the second Region | Typical RPO | Typical RTO |
|---|---|---|---|
| Backup and restore | Backups and templates | Hours | Up to a day |
| Pilot light | Live data, but application servers off or not deployed | Minutes | Tens of minutes |
| Warm standby | A small copy that already works | Seconds | Minutes |
| Multi-site active/active | A copy already serving users | Near zero | Near zero |

Cost rises as you go down. To tell the middle two apart, ask whether the second Region could answer a request right now. A warm standby can. A pilot light can't.

**Example.** An order system may lose 5 minutes of data and be down for an hour. A nightly backup fails the first number. Pilot light meets both, so warm standby would be money wasted. If the business cuts the RTO to 10 minutes, warm standby becomes the answer.

The labels are not strict. Amazon RDS can replicate automated backups, including transaction logs, to another Region. That loses far less data than a nightly copy, with no database running there.

**AWS Elastic Disaster Recovery** is a pilot light for servers, on premises or on EC2. It copies disks continuously and launches the servers when you need them. It doesn't redirect users, and after a failover you must start replication in the reverse direction yourself.

## Make the failover itself reliable

AWS services have two sides. The **control plane** creates and changes things. The **data plane** does the daily work, such as answering DNS queries. The data plane is simpler and more likely to keep working in an outage, so recovery should depend on it.

This explains three choices:

- **Routing.** Editing a Route 53 record is a control plane action. Create failover records in advance and switch them through health checks.
- **Capacity.** Launching instances is also a control plane action, and capacity isn't guaranteed. **Static stability** means having enough running before the failure. If you need 30 instances across three zones, run 15 in each, so any two can carry the load.
- **Who decides.** Automatic failover is fast, but a false alarm can cause an outage. For a move between Regions, a person often starts it and automation does the steps.

Amazon Application Recovery Controller (ARC) has a tool for each situation:

- **Zonal shift:** you move traffic away from one zone, for a limited time.
- **Zonal autoshift:** AWS starts that move for you.
- **Routing control:** on/off switches for traffic between Regions. They don't monitor health. Safety rules can stop someone from turning everything off.
- **Region switch:** a plan that runs the whole recovery in order, across accounts.

ARC readiness check closed to new customers in April 2026, so don't choose it for a new design.

Two details slow down recoveries that look finished:

- **Open connections.** A DNS change affects only new connections. An Application Load Balancer keeps client connections for up to an hour by default, so shorten its keepalive duration.
- **Databases.** For an Aurora global database, **switchover** is for healthy clusters and loses no data. **Failover** is for a real outage and may lose seconds.

An EBS Multi-AZ volume replicates to its standby zone by itself, but you have to start the failover.

## Protect the backups

First decide who might destroy them.

- **Someone makes a mistake:** Recycle Bin can bring back deleted EBS volumes and snapshots.
- **An administrator must not delete them early:** AWS Backup Vault Lock in **compliance mode**. After its grace period, nobody can remove the lock. In **governance mode**, someone with enough permission can.
- **The whole account may be lost:** copy backups to a **logically air-gapped vault**. It is always locked in compliance mode, and you can share it with a recovery account. The owning account controls that share, though. With **multi-party approval**, a chosen group can grant access even when the owning account is out of reach.

To cover many accounts, use backup policies in AWS Organizations. A policy only *names* a vault and an IAM role. Create both in every account, for example with CloudFormation StackSets.

## Prove that it works

An untested plan is a guess. Match the test to the question:

- **Can we restore?** AWS Backup restore testing runs restores on a schedule and measures the time.
- **Do we survive this fault?** Use AWS Fault Injection Service (FIS). Write a hypothesis first: "if one zone fails, orders per minute drop by less than 5%". A **stop condition** ends one experiment when an alarm fires. The **safety lever** stops all experiments in an account and Region, and blocks new ones.
- **Does the standby Region secretly need the primary?** Run a Resilience Hub isolation test on the *standby* Region. A recovery test answers something else: how quickly you come back.

Availability Zone names, such as `us-east-1a`, can point to different places in different accounts. In a test across accounts, use the zone **ID**.

## How to recognize it

- **"Can serve traffic immediately, at reduced capacity"**: warm standby.
- **"No database running in the recovery Region"**: replicated backups, not a read replica.
- **"Must not depend on changing DNS records"**: routing control, or failover records made in advance.
- **"DNS changed, but some clients stayed"**: long-lived connections, not the record's time to live (TTL).
- **"One customer's request took down everyone"**: cells.
- **"Even if the account is compromised"**: a logically air-gapped vault.
- **"Planned move, no data loss"**: switchover.

Be suspicious of an option that adds a Region when the failure was in code or data.

## Official documentation

- [Disaster recovery options in the cloud](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)
- [Choosing a recovery strategy](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html)
- [Relying on the data plane during recovery](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp04.html)
- [Static stability](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp05.html)
- [Isolating failures with cells](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel10-bp03.html)
- [Comparing ARC capabilities](https://docs.aws.amazon.com/r53recovery/latest/dg/compare-capabilities.html)
- [Routing control best practices](https://docs.aws.amazon.com/r53recovery/latest/dg/route53-arc-best-practices.regional.html)
- [Failback with Elastic Disaster Recovery](https://docs.aws.amazon.com/drs/latest/userguide/failback-failover-region-region.html)
- [Recovery for Aurora global databases](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html)
- [Replicating RDS automated backups](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html)
- [EBS Multi-AZ volumes](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html)
- [AWS Backup Vault Lock](https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html)
- [Logically air-gapped vaults](https://docs.aws.amazon.com/aws-backup/latest/devguide/logicallyairgappedvault.html)
- [Restore testing](https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html)
- [Planning FIS experiments](https://docs.aws.amazon.com/fis/latest/userguide/getting-started-planning.html)
- [Resilience Hub isolation test](https://docs.aws.amazon.com/resilience-hub/latest/userguide/next-gen-resilience-testing-multi-region-isolation.html)
