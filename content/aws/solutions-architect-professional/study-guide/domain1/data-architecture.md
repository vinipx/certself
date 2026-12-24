---
title: Data, storage and databases
---

# Data, storage and databases

Most companies ask very different things of the same data. An app needs one record in milliseconds, an analyst needs totals over three years, and a partner needs a result without seeing the rows. No single store does all of that well.

**The rule:** describe how the data is read and written before you name a service. Then pick the option that meets the need with the least for your team to run.

## Start with the access pattern

- **Known lookups at high volume:** Amazon DynamoDB, a key-value database. You design the keys around questions you already know.
- **Related tables and changing queries inside an application:** Amazon Aurora or Amazon RDS, the relational databases.
- **Large joins and totals for analysts:** Amazon Redshift, a data warehouse.
- **Files that several engines must query:** a data lake on Amazon S3.

When two patterns are both demanding, use two stores and a managed link. **Zero-ETL integrations** copy changes from DynamoDB or Aurora into Redshift with no pipeline code. (ETL means extract, transform, load.) The copy is slightly behind, so check how fresh the reports must be.

**Example.** A bike-rental company unlocks a bike by its ID, thousands of times a minute. Planners also ask new questions each week, such as "which stations run empty when it rains?"

1. DynamoDB holds the current state of each bike, keyed by bike ID.
2. A zero-ETL integration feeds Redshift, where planners join trips with weather.
3. Trips from past years stay in S3, and Redshift queries them there.

Reports can't slow down an unlock, and nobody maintains a copy job.

## Build the lake on tables, not loose files

Parquet files store data by column, so they are fast to scan. But deleting one customer means rewriting files. **Apache Iceberg** is a table format that adds row-level updates and deletes, safe concurrent writes and queries of past versions.

Iceberg tables need care: small files must be merged and old snapshots removed. **Amazon S3 Tables** does this for you. With Iceberg in an ordinary bucket, maintenance is yours to arrange.

**Redshift Spectrum** queries files in S3 without loading them, but can't update them. On RA3 nodes it uses separate servers. On RG nodes and Redshift Serverless, the queries use your own compute, so don't assume they always take load off the warehouse.

## Move the data

- **From software-as-a-service apps such as Salesforce:** Amazon AppFlow, configured without code.
- **For existing Apache Kafka clients:** Amazon MSK, which is managed Kafka.
- **From a stream straight into Redshift:** streaming ingestion from Kinesis Data Streams or MSK, with no S3 step.
- **With your own Spark or Hive jobs:** Amazon EMR.

**EMR Serverless** runs those jobs with no cluster to size. Choose EMR on EC2 when you want to control the machines. There, Spot Instances suit task nodes, because they hold no lasting data. On EMR 6 and later, the process that manages a job can also run on task nodes unless you restrict it.

Kafka consumers in other accounts can use **multi-VPC private connectivity**, even if IP ranges overlap. It works in one Region and needs authentication on the cluster. MSK Replicator copies topics within or between Regions, but both MSK clusters must be in the same account.

## Stay available across zones and Regions

First ask whether the requirement is about an Availability Zone or a Region. RDS Multi-AZ covers zones only. In a Multi-AZ **DB instance** deployment the standby serves no reads. In a Multi-AZ **DB cluster** deployment, two readers do.

For Regions, ask where writes happen and how much data you may lose:

| Option | Writes | Loss if a Region fails | Watch for |
|---|---|---|---|
| Aurora Global Database | One primary Region. Secondaries can forward writes to it | Typically seconds | Write forwarding is off by default |
| DynamoDB global table, eventual consistency (MREC) | Every replica Region | Recent writes not yet copied | The last writer wins, for the whole item |
| DynamoDB global table, strong consistency (MRSC) | Every replica Region | No acknowledged write | Exactly three Regions, slower writes, no transactions or TTL (automatic expiry) |

MRSC needs three replicas, or two replicas and a **witness**, which helps protect the writes but serves no application traffic. If replicas must sit in different accounts, only MREC is available.

## Match shared storage to its clients

- **Linux clients over NFS**, a file-sharing protocol: Amazon EFS.
- **Windows clients over SMB**, the Windows equivalent: FSx for Windows File Server.
- **Both, or iSCSI block storage as well:** FSx for NetApp ONTAP.
- **High-performance computing on Linux:** FSx for Lustre, which can show S3 objects as files.

For Lustre, then ask whether you can recreate the data. **Scratch** file systems don't replicate, so they suit short jobs. **Persistent** ones suit longer work that can't tolerate a failed file server.

## Cache only what may be stale

Ask of each read: "Is it harmful if this is a few seconds old?" If it is, read the database.

- **DynamoDB Accelerator (DAX)** speeds up repeated, eventually consistent reads. It passes strongly consistent reads to DynamoDB and doesn't cache them.
- **Lazy loading** fills the cache after a miss. **Write-through** updates it on each write. They work together, with an expiry time as a safety net.
- **ElastiCache Global Datastore** gives other Regions read-only copies. Only the primary accepts writes.

Older advice says ElastiCache never keeps data safely. Node-based Valkey clusters now offer durability, so read the requirement before you reject it.

## Share without copying

- **AWS Lake Formation** grants access to tables, rows and columns in the lake. For a growing lake, attach **LF-Tags** to data and grant access by tag. New tables inherit the tags of their database. **Hybrid access mode** lets you start without breaking jobs that use IAM permissions.
- **Redshift data sharing** gives other warehouses live access, with no copy.
- **AWS Clean Rooms** lets parties run approved analysis on combined data without seeing each other's underlying rows.

The first two show the recipient the data you grant. If the recipient must see only permitted results, you need Clean Rooms.

## How to recognize it

- **"Any new question" beside "millisecond lookups"**: two stores with a managed link.
- **"Delete one customer's rows" and "no maintenance jobs"**: S3 Tables.
- **"No acknowledged write may be lost" across Regions**: MRSC. If losing a few seconds is acceptable, you don't need it.
- **"Can be rerun"**: temporary storage is enough.
- **"Must be current"**: skip the cache for that read.
- **"New tables every week"**: grant by tag, not by name.
- **"Neither party may see the rows"**: Clean Rooms.

Be suspicious of an option that makes one store do everything.

## Official documentation

- [Choosing an AWS database](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html)
- [DynamoDB zero-ETL integration with Redshift](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/RedshiftforDynamoDB-zero-etl.html)
- [S3 Tables maintenance](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-maintenance.html)
- [Redshift Spectrum](https://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-overview.html)
- [EMR Serverless](https://docs.aws.amazon.com/emr/latest/EMR-Serverless-UserGuide/emr-serverless.html)
- [MSK multi-VPC private connectivity](https://docs.aws.amazon.com/msk/latest/developerguide/aws-access-mult-vpc.html)
- [Multi-AZ DB clusters](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html)
- [Aurora write forwarding](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-write-forwarding.html)
- [DynamoDB multi-Region strong consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/global-tables-mrsc.html)
- [FSx for Lustre deployment options](https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-fsx-lustre.html)
- [DAX and consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.consistency.html)
- [Lake Formation tag-based access control](https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html)
- [What is AWS Clean Rooms?](https://docs.aws.amazon.com/clean-rooms/latest/userguide/what-is.html)
