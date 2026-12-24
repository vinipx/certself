---
title: Storage and database costs
---

# Storage and database costs

Storage and database bills often grow because you pay for something you don't need: old file versions, empty disk space, idle database hours, or the same query run a thousand times.

**The rule: find what the bill is really charging for, then pick the cheapest option that removes that charge and still meets every requirement.**

## The price per gigabyte is only one part

Object storage in Amazon S3 has several costs beyond the space itself:

- **Retrieval fees.** Infrequent-access and archive classes charge for each gigabyte you read, though bulk restores from S3 Glacier Flexible Retrieval are free. A busy month can wipe out the saving.
- **Minimum size.** S3 Standard-IA (infrequent access) bills an object under 128 KB as if it were 128 KB.
- **Minimum time.** Standard-IA charges for at least 30 days, so files replaced every day don't belong there.
- **Per-object costs.** Moving an object to another class is a paid request. S3 Glacier Flexible Retrieval and Deep Archive also add 40 KB of overhead to each object.

If nobody can predict how often objects will be read, choose **S3 Intelligent-Tiering**. It moves each object between tiers for a small monitoring fee, with no retrieval fee. Objects stay available in milliseconds unless you switch on its optional archive tiers. It doesn't monitor objects under 128 KB, so tiny files gain nothing.

## Example: 200 million tiny records

A company must keep 200 million records of 2 KB each for seven years. Nobody expects to read them, and a restore may take two days.

| | Upload each record | Bundle into 100 MB files first |
|---|---|---|
| Data | 400 GB | 400 GB |
| Objects | 200 million | 4,000 |
| Overhead at 40 KB each | About 8,000 GB | Less than 1 GB |

Both columns use S3 Glacier Deep Archive, the lowest-cost class. In the first, the overhead is twenty times the data, and there are 200 million requests to pay for. Bundle first, then archive.

This stops being the answer if people need single records quickly, because they must restore a whole bundle first.

## When the bucket grows but the file count doesn't

A **versioned** bucket keeps the old copy each time a file is overwritten or deleted. Old copies are called noncurrent versions, and you pay for them. Failed large uploads can also leave parts behind.

A lifecycle rule is an instruction that S3 applies to objects as they age. The obvious one, "expire objects after 30 days", doesn't help here. In a versioned bucket it adds a delete marker, and the data stays as a noncurrent version. You need two other actions: **expire noncurrent versions** and **abort incomplete multipart uploads**.

## Disks, file shares and moving data

- **Large files read in sequence, often:** Throughput Optimized HDD (`st1`), a type of Amazon EBS disk. Cold HDD (`sc1`) costs less but is for data you read less often. Neither can be a boot volume.
- **Windows file shares:** Amazon FSx for Windows File Server. Its HDD option is designed for home directories and department shares. Amazon EFS uses NFS, the file protocol common on Linux, so it isn't a substitute.
- **Moving a file share over a link with room to spare:** AWS DataSync, which can repeat the copy and send only what changed. S3 File Gateway is for on-premises applications that keep using the files.
- **Sharing a large dataset with other AWS customers:** Requester Pays. They pay for requests and downloads, and you still pay for storage.

## Databases: name the bottleneck first

A larger instance is billed every hour. Look for the option that fixes only what is wrong.

| What is happening | Lower-cost choice | Tempting, but wrong |
|---|---|---|
| The same slow query runs all day and slightly old results are fine | Amazon ElastiCache, an in-memory cache | A read replica: another instance to pay for, and it still runs the query |
| "Too many connections", but light query load | Amazon RDS Proxy, which shares a small pool of connections | A larger instance |
| Storage growth is unknown | Start small and turn on RDS storage autoscaling, with a maximum | Allocating three years of space today |
| SQL app, idle for long, irregular periods | Aurora serverless with a minimum of 0 capacity units, so it pauses | A reserved instance, which commits you to idle hours |
| Steady, predictable DynamoDB traffic | Provisioned capacity with auto scaling | On-demand, which suits spiky or unknown traffic |
| Totals of a few columns over billions of rows | Amazon Redshift, which stores data by column | A larger row-based database, which still reads whole rows |

Three limits decide close calls:

- **Storage autoscaling only goes up.** You can't simply shrink the allocated storage later.
- **A paused Aurora instance takes time to wake.** Expect around 15 seconds, or 30 seconds or more after a pause longer than 24 hours. If the first user can't wait, set a higher minimum.
- **Stopping an RDS instance is a short break.** RDS starts it again after seven days, and you pay for its storage meanwhile.

### Leaving a commercial engine

Moving from Oracle to Aurora PostgreSQL ends the Oracle license cost, but it is two jobs. **DMS Schema Conversion** converts the tables and stored code. An **AWS Database Migration Service (DMS)** task copies the rows, then keeps copying changes until you switch over.

### Backups: recovery or records?

Automated RDS backups let you restore to a point in time, for **35 days** at most. For records kept for years and only queried, export snapshots to S3. The export is compressed Parquet, a column-based file format that Amazon Athena can query without a running database.

## Seeing the cost

**AWS Budgets** warns you, including when spend is only *forecast* to pass a limit. **Cost Explorer** helps you explore what you spent. To split costs by project, tagging resources isn't enough: someone must activate the tag key for cost allocation. In an organization, that happens in the management account.

## How to recognize it

First cross out anything that breaks a requirement. Then look for the words that name the real charge:

- "Unpredictable access" and "milliseconds": Intelligent-Tiering.
- "Millions of small files" and "archive": bundle first.
- "Versioning is on" and "storage keeps growing": noncurrent versions.
- "Same query" and "a few minutes old is fine": a cache.
- "Idle", "irregular" and "SQL joins": Aurora serverless that pauses.

Don't trust the lowest price per gigabyte until you have checked object size, how often the data is read and how long it is kept.

## Official documentation

- [S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)
- [S3 Lifecycle: transition considerations](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html)
- [S3 Lifecycle: rule elements](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html)
- [Requester Pays buckets](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RequesterPaysBuckets.html)
- [EBS HDD volumes](https://docs.aws.amazon.com/ebs/latest/userguide/hdd-vols.html)
- [FSx for Windows File Server](https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html)
- [AWS DataSync](https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html)
- [RDS storage autoscaling](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.Autoscaling.html)
- [Planning for RDS Proxy](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-planning.html)
- [Exporting RDS snapshots to S3](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ExportSnapshot.html)
- [Aurora serverless auto-pause](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html)
- [DynamoDB capacity modes and cost](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/CostOptimization_TableCapacityMode.html)
- [AWS Database Migration Service](https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html)
- [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
