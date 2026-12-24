---
title: Network performance and data ingestion
---

# Network performance and data ingestion

Data often arrives late because it takes the wrong path, not because a server is slow. The line may be too narrow, the network may not route where you need it to, or the service receiving the data may deliver in batches when you need seconds.

**The rule: work out the path first, then choose the service.** Ask three things. What kind of traffic is it? How much must move, and by when? Who reads it afterwards?

## Choose the way in

**At the edge.** Amazon CloudFront suits web content, whether or not it can be cached. AWS Global Accelerator suits other TCP or UDP traffic, such as a multiplayer game. It caches nothing. It gives clients two fixed IP addresses and carries traffic over the AWS network to a healthy endpoint nearby.

**At the load balancer.** An Application Load Balancer (ALB) reads HTTP requests, so it can route by path or host. A Network Load Balancer (NLB) works on connections, and gives you one fixed IP address per Availability Zone. If you need both features, register the ALB as a target of the NLB.

**In the subnets.** Put the internet-facing load balancer in public subnets and the servers in private ones. For outbound downloads, use a NAT gateway, which lets servers start connections but accepts none from outside. A zonal NAT gateway lives in one Availability Zone, so create one per zone. A regional NAT gateway covers several zones by itself.

## Connect networks

- **A few VPCs (virtual private clouds, your private networks):** VPC peering, a one-to-one link. The address ranges can't overlap.
- **Many VPCs, or VPCs plus a data center:** AWS Transit Gateway, a Regional router that everything attaches to. To join two Regions, peer their transit gateways and add static routes.
- **On premises, over the internet:** AWS Site-to-Site VPN, which is encrypted.
- **On premises, with steady performance:** AWS Direct Connect, a dedicated line. It isn't encrypted by default. Run a VPN over it if you need both.

Peering is not transitive: if A peers with B, and B with C, A still can't reach C.

## Match the service to the data

| Need | Service | What it doesn't do |
|---|---|---|
| Several applications read the same events within about a second, and can replay them | Amazon Kinesis Data Streams | Keep records beyond 24 hours unless you raise the retention |
| Events delivered to a destination in batches, converted to Parquet on the way | Amazon Data Firehose | Store a stream that applications can read again |
| Files copied from on-premises storage, on a schedule | AWS DataSync | Exceed the speed of your line |
| Partners keep sending files over SFTP | AWS Transfer Family | Require partners to change their client |
| Scheduled conversion of files, with a table catalog | AWS Glue | Give you a cluster to configure |
| Custom Spark or HBase, with control of the cluster | Amazon EMR on EC2 | Remove cluster management |
| Occasional SQL directly on files in S3 | Amazon Athena | Need data to be loaded first |

Parquet appears often because it stores data by column. Athena can then read only the parts a query needs, which is faster and cheaper than scanning whole CSV or JSON files.

For dashboards, AWS Quick Sight (formerly Amazon QuickSight) can import data into SPICE, its in-memory engine. This suits many people viewing data that changes once a day. SPICE holds a copy, so schedule a refresh.

To keep ingestion private, create an interface VPC endpoint for the service, such as Kinesis Data Streams. The endpoint provides the path. An endpoint policy limits what can be reached through it.

## Example: will it fit in the night?

A lab produces 10 TB every night. It must be in Amazon S3 within 8 hours, and the lab has a 1 Gbps internet line.

1. Convert to bits: 10 TB x 8 = 80 terabits.
2. Divide by the time: 80 terabits over 28,800 seconds is about 2.8 Gbps.
3. Allow for real use: at 80 percent utilization, the line must offer about 3.5 Gbps.

The current line can move only about 2.9 TB in that time. DataSync would fill the line but can't widen it, and extra VPN tunnels would share it. The lab needs more bandwidth, such as a 10 Gbps Direct Connect connection, with DataSync running over it.

## When the rule doesn't hold

- **Fixed IP addresses don't prove Global Accelerator.** CloudFront can now provide static addresses on request. Let the protocol decide.
- **Delivery to S3 without code doesn't prove Firehose.** Kinesis Data Streams can now deliver to S3 too. In an ordinary bucket, though, records keep their original format, so conversion to Parquet there still points to Firehose.
- **More capacity doesn't fix a bad partition key.** Kinesis splits a stream into shards and uses the partition key to choose one. If one customer's key outgrows a shard, adding shards or using on-demand mode doesn't help. Choose a key with many evenly used values.
- **A device isn't the default for terabytes.** AWS Snowball Edge is closed to new customers, although the exam guide still lists the Snow Family. Do the arithmetic first.

## How to recognize it

- **"UDP" and "several Regions":** Global Accelerator.
- **"Route by path" and "allowlist fixed IP addresses":** an ALB behind an NLB.
- **"New VPCs every month" or "everything must reach everything":** Transit Gateway.
- **"Replay", "reprocess" or "several consumers":** Kinesis Data Streams.
- **"Within minutes", "Parquet" and "no consumer to run":** Firehose.
- **"HBase" or "custom software on the nodes":** EMR on EC2.
- **A data size, a deadline and a line speed:** a calculation. Do it before you read the options.

Then check what each remaining option leaves unchanged. If the line, the route or the partition key is the problem, a faster service around it won't help.

## Official documentation

- [What is AWS Global Accelerator?](https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html)
- [Use an Application Load Balancer as a target of a Network Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/application-load-balancer-target.html)
- [Example: VPC with servers in private subnets and NAT](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html)
- [Regional NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html)
- [How VPC peering works](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html)
- [What is AWS Transit Gateway?](https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html)
- [Direct Connect with Site-to-Site VPN](https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/aws-direct-connect-site-to-site-vpn.html)
- [What is Amazon Kinesis Data Streams?](https://docs.aws.amazon.com/streams/latest/dev/introduction.html)
- [Kinesis Data Streams delivery to S3](https://docs.aws.amazon.com/streams/latest/dev/data-delivery.html)
- [Kinesis Data Streams with interface VPC endpoints](https://docs.aws.amazon.com/streams/latest/dev/vpc.html)
- [Firehose record format conversion](https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html)
- [DataSync: timelines for large migrations](https://docs.aws.amazon.com/datasync/latest/userguide/datasync-large-migration-timelines.html)
- [What is AWS Transfer Family?](https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html)
- [What is AWS Glue?](https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html)
- [When should I use Athena?](https://docs.aws.amazon.com/athena/latest/ug/when-should-i-use-ate.html)
- [Importing data into SPICE](https://docs.aws.amazon.com/quick/latest/userguide/spice.html)
