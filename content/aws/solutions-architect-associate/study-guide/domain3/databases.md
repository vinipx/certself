---
title: Database performance and caching
---

# Database performance and caching

"The database is slow" describes several different problems. The database may be answering too many reads, running out of connections, sending every write to one place, or sitting on slow storage. Each has its own fix, and a fix for one does little for the others.

**The rule: name the bottleneck, then choose the service.** If you are choosing a new database, start from the access pattern, meaning how the application asks for its data.

## Match the database to the access pattern

- **Lookups by key, no joins, huge scale:** Amazon DynamoDB, a managed key-value and document database. Shopping carts and sessions fit well.
- **Joins and transactions across tables:** a relational database, on Amazon RDS (managed database engines) or Amazon Aurora (AWS's own engine, compatible with MySQL or PostgreSQL).
- **Analytics over large volumes:** Amazon Redshift, a data warehouse.
- **Relationships, such as fraud rings or social networks:** Amazon Neptune, a graph database.
- **MongoDB or Cassandra workloads:** Amazon DocumentDB or Amazon Keyspaces.

Aurora's two editions are not interchangeable. An application that relies on a PostgreSQL extension, such as PostGIS for maps, needs Aurora PostgreSQL. Amazon Aurora DSQL, a separate serverless database, is also PostgreSQL-compatible, but it doesn't offer extensions such as PostGIS.

If a migration changes the engine, for example from Oracle to Aurora PostgreSQL, there are two jobs. AWS Database Migration Service (DMS) Schema Conversion converts tables and stored code. A DMS task then copies the data and keeps replicating changes until you switch over.

## Match the fix to the bottleneck

| Symptom | Fix | What it doesn't do |
|---|---|---|
| Reports or reads overload the primary | Read replica | Take writes, or guarantee current data |
| "Too many connections", often from AWS Lambda functions | Amazon RDS Proxy, which pools and reuses connections | Cache results |
| The same slow query runs again and again | Amazon ElastiCache, an in-memory cache | Work without changes to your code |
| Popular DynamoDB items need microsecond reads | DynamoDB Accelerator (DAX) | Speed up strongly consistent reads |
| Aurora reads rise and fall every day | Aurora Auto Scaling plus the reader endpoint | Resize the writer |
| Sudden surges in reads and writes | Aurora serverless | Remove the need to set a sensible capacity range |
| Storage must answer in under a millisecond | io2 Block Express volumes | Lift the limits of a small instance class |

Two details in this table catch people out:

- **Replicas don't receive traffic by themselves.** The application must connect to them. In Aurora, the reader endpoint spreads connections over the replicas, while the cluster endpoint always leads to the writer.
- **Faster storage is not the same as more storage operations.** You can give a larger gp3 volume more IOPS (input/output operations per second), but its latency stays in single-digit milliseconds.

## Keep a cache correct

A cache keeps a copy, and a copy can be wrong. The two main strategies fail in opposite ways:

- **Lazy loading** fills the cache when a read misses. An empty cache refills itself, but a cached value can be stale after the database changes.
- **Write-through** updates the cache on every database write. Cached values stay current, but a new, empty node lacks each key until it is next written.

Use both together when updates must show at once and nodes may be replaced. A time to live (TTL), which expires a key after a set time, only limits how old a value can get. It doesn't make it fresh.

## Example: a table that throttles while mostly idle

A shop stores orders in DynamoDB. The partition key, the value that decides where an item is stored, is the order date. On a sale day, 3,000 orders of 1 KB arrive each second.

Every order has the same key value, `2026-11-27`, and the sort key is the order time, so new orders all aim at the same partition. One partition accepts up to 1,000 write units per second, and a 1 KB write uses one unit. The day's traffic is three times that, so writes are throttled, even though the table as a whole has capacity to spare.

More table capacity doesn't raise the partition's limit, and neither does on-demand mode. The fix is to spread the writes:

- Use a key with many different values, such as the order ID.
- Or add a suffix to the date, from `2026-11-27.1` to `2026-11-27.10`. This is called write sharding. The price is that reading one full day now takes ten queries.

## When the rule doesn't hold

- **Replicas lag.** RDS read replicas copy changes asynchronously, so a read that must see the latest write belongs on the primary.
- **A Multi-AZ standby isn't always idle.** Multi-AZ keeps copies in separate Availability Zones. In a Multi-AZ DB *instance* deployment, the one standby serves no reads. In a Multi-AZ DB *cluster*, the two standbys do.
- **Caches need repeated reads.** DAX and ElastiCache help little if each request asks for something different, and DAX is a poor fit for write-heavy work.
- **"Global" doesn't mean local writes.** An Aurora global database writes in one primary Region. Its write forwarding feature still sends the write there. DynamoDB global tables accept writes in every Region. In their default mode, other Regions can briefly show old data, and the last write wins a conflict.

## How to recognize it

Look for the words that name the bottleneck:

- **"Many Lambda functions" with connection errors:** RDS Proxy.
- **"Reporting slows the application":** a read replica, if slightly old data is acceptable.
- **"Microseconds" with DynamoDB and "minimal code changes":** DAX.
- **"Throttled" although the table is below its limits:** a poor partition key.
- **"Unpredictable" demand that includes writes:** Aurora serverless. If only reads vary, look at Aurora Auto Scaling.
- **"Users in several Regions" who need fast local writes to key-based data:** DynamoDB global tables.

Then test each remaining option with one question: does it relieve this bottleneck, or just add capacity somewhere else?

## Official documentation

- [Choosing an AWS database service](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html)
- [Working with DB instance read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)
- [Amazon RDS Proxy](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html)
- [Amazon RDS storage types](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html)
- [Aurora Auto Scaling with Aurora Replicas](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Integrating.AutoScaling.html)
- [How Aurora serverless works](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.how-it-works.html)
- [Aurora global databases](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html)
- [ElastiCache caching strategies](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)
- [DynamoDB Accelerator (DAX)](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html)
- [DynamoDB write sharding](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html)
- [DynamoDB burst and adaptive capacity](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/burst-adaptive-capacity.html)
- [DynamoDB global tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html)
- [DMS Schema Conversion](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_SchemaConversion.html)
