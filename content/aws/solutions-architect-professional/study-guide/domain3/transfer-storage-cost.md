---
title: Transfer, storage and database costs
---

# Transfer, storage and database costs

A cheaper price per gigabyte can still produce a bigger bill. Transfer, requests, retrieval and minimum charges sit beside the price you compared.

**The rule:** find the part of the bill that dominates, change only that part, and check that the cheaper option still meets every requirement.

## Follow the bytes

For any flow, ask three things: where it starts, where it ends, and which paid components it crosses. An Availability Zone (AZ) is an isolated location inside a Region. Transfer between zones is charged in both directions, and transfer between Regions is charged on the way out of the source.

**Example.** Servers in private subnets of zones A and B read 30 TB a month from Amazon S3 in their own Region. Their only way out is a NAT gateway in zone A.

1. Every gigabyte pays NAT gateway processing.
2. Traffic for the zone B servers also crosses zones.
3. A second NAT gateway in zone B removes the crossing but keeps the processing charge.
4. An S3 **gateway endpoint**, a free private route from the VPC (your private network in AWS) to S3, removes both for this traffic.

Step 3 is an improvement, not the best answer. Keep NAT for traffic that really goes to the internet.

## Choose the network path

| Path | What you pay for | Choose it when | Watch for |
|---|---|---|---|
| Gateway endpoint | Nothing | VPC workloads use S3 or DynamoDB in the same Region | Unreachable from on premises, peered VPCs or a transit gateway |
| Interface endpoint | Hours in each zone, plus gigabytes | You need another AWS service, or private access from on premises | Repeating idle endpoints in every VPC |
| VPC peering | Only transfer across zones or Regions | A few VPCs exchange a lot of data | Not transitive: A to B and B to C doesn't give A to C |
| Transit gateway | Hours per attachment, plus gigabytes sent into it | Many VPCs must reach each other | Large flows that don't need the hub |
| NAT gateway | Hours, plus gigabytes | Private workloads need the internet | AWS service traffic passing through it |

Two kinds of cost pull in opposite directions. **Hourly** charges repeat with every copy, so sharing helps when traffic is small. **Per-gigabyte** charges grow with volume, so large flows deserve a direct path. Often the answer is to share by default, with an exception for one heavy flow.

When you compare zones across accounts, use the **AZ ID**, not the zone name. The same name can mean different physical zones.

## Cache and copy only what helps

Transfer from AWS origins to CloudFront, the AWS content delivery network, is free. **Origin Shield** adds one more shared cache in front of the origin. It pays off when viewers in many places request the same cacheable objects. For rarely cached content, it mostly adds request charges.

A second-Region copy has a running cost. Ask how fresh it must be and how much of the data needs it:

- **Kept up to date, and used locally:** a replica. With a DynamoDB global table, every write is also billed in the replica's Region.
- **Needed now and then:** a scheduled export or backup copy.
- **Only part of the data matters:** filter the replication rule, and choose a cheaper storage class for the copy.

The same question applies to Amazon Bedrock. Its global inference profile costs less than a geographic one, but it fits only if prompts may be processed in any supported Region.

## Read the small print on storage

Before you move data to a colder tier, check four things:

1. **Reads.** Infrequent Access and Glacier classes charge for retrieval. S3 Intelligent-Tiering doesn't, but it charges a monitoring fee per object. Choose it when you can't predict access.
2. **Size.** Objects under 128 KB rarely gain from a colder class. Standard-IA bills them as 128 KB, and Intelligent-Tiering never moves them.
3. **Time.** Leaving early costs money. The minimum is 30 days in Standard-IA, 90 in Glacier Instant and Flexible Retrieval, and 180 in Deep Archive.
4. **Restore.** Deep Archive and archived EBS snapshots need hours or days before you can read them.

Snapshots of Amazon EBS, the disk storage for EC2, have one more trap. They are **incremental**: each stores only what changed. Archiving one turns it into a full copy. That suits the final snapshot of a retired volume, not a daily series.

## Pay for disk performance separately

A `gp2` volume gets more IOPS (read and write operations per second) as it grows, so people buy space they don't need. With `gp3`, you set IOPS and throughput separately from size, within limits. Start there.

Keep Provisioned IOPS volumes, such as `io2`, when the workload needs consistent sub-millisecond latency, higher durability or one disk safely attached to several instances. A high IOPS number alone isn't proof: `gp3` reaches 80,000.

The newer `gp3a` bills used rather than provisioned storage, but has no free performance baseline. It can suit large, mostly empty volumes. The exam guide doesn't name it.

## Fit the database price to its pattern

- **Aurora spends heavily on I/O:** compare Aurora I/O-Optimized. It has no separate I/O charge, but instances and storage cost more. AWS puts the turning point at about 25% of Aurora spend.
- **The database is idle for long periods:** use Aurora serverless with a minimum of zero, if users accept a short wait when it resumes. Open connections stop it from pausing.
- **DynamoDB traffic is steady:** use provisioned mode, then reserved capacity.
- **DynamoDB storage costs more than half of its throughput:** consider the Standard-IA table class.

For commitments, a **reserved DB instance** ties you to a Region, engine and instance type. A **Database Savings Plan** commits you to an hourly spend for one year and can follow a move between engines, services and Regions. It covers instance generation 7 and newer, plus serverless. Compute Savings Plans don't cover databases.

## Keep logs without keeping everything

CloudWatch log groups keep data forever unless you set a retention period. The Essentials log class, formerly called Infrequent Access, costs less to ingest but has no metric filters or subscription filters. You choose the class when you create the group and can't change it later.

In metrics, every unique combination of dimensions is billed as its own custom metric. Put request IDs in the log event, not in a dimension.

## How to recognize it

- **"S3 traffic from private subnets" and a high NAT bill**: a gateway endpoint.
- **"One pair of VPCs produces most of the traffic"**: a direct path for that pair, with the hub kept for the rest.
- **"Dozens of VPCs, nearly idle endpoints"**: shared interface endpoints.
- **"Millions of tiny files"**: combine them before archiving.
- **"Unknown or changing access"**: Intelligent-Tiering, unless the objects are tiny.
- **"Engine or Region will change this year"**: a Database Savings Plan, not a reservation.

Be suspicious of an option that treats two different workloads the same way.

## Official documentation

- [NAT gateway pricing](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html)
- [Gateway endpoints for S3](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html)
- [Understanding data transfer charges](https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html)
- [Transit gateway pricing](https://aws.amazon.com/transit-gateway/pricing/)
- [Centralized access to VPC endpoints](https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-access-to-vpc-private-endpoints.html)
- [CloudFront Origin Shield](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html)
- [S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)
- [Guidelines for archiving EBS snapshots](https://docs.aws.amazon.com/ebs/latest/userguide/archiving-guidelines.html)
- [General Purpose SSD volumes](https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html)
- [Aurora storage configurations](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html)
- [DynamoDB table classes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.tableclasses.html)
- [Savings Plans FAQs](https://aws.amazon.com/savingsplans/faqs/)
- [CloudWatch log classes](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html)
