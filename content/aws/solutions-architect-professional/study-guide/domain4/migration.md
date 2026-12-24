---
title: Migration and modernization
---

# Migration and modernization

A company leaving a data center has a deadline and hundreds of applications. Redesigning them all misses the deadline, and copying them all moves the waste too.

**The rule:** pick the strategy that changes the least while still meeting every stated constraint. Modernize after the move, unless changing the application is the goal.

## Find out what must move together

A **move group** is a set of applications that depend on each other so tightly that they must move together. A **wave** is one or more move groups moved in the same period.

Not every connection ties applications together. A shared database usually does. A nightly file transfer that tolerates delay doesn't. Something that everything uses, such as Active Directory, can't define a group: build a domain controller in AWS first.

To find connections, use the AWS Transform discovery tool. Access to vCenter (the VMware management server) shows inventory and performance. Seeing which servers talk to each other also needs access to their operating systems.

Start with a few simple applications, and keep four or five waves planned ahead.

## Pick one of the 7 Rs

| Strategy | Choose it when | What you accept |
|---|---|---|
| Retire | Nobody uses it, or it has no business value | Checking that it is really unused |
| Retain | Something else must move first, or it needs special hardware | Running it where it is for now |
| Rehost | It must move quickly with no application change | You still manage the servers |
| Relocate | The platform itself, such as VMware, must stay | You still run that platform |
| Repurchase | A product, often software as a service, can replace it | Data migration and retraining |
| Replatform | A managed database or container removes work, with few changes | Compatibility testing |
| Refactor | The design blocks what the business needs | The most time and risk |

AWS advises against refactoring during a large migration.

**Example.** A publisher has eight months to leave its data center.

- A timesheet tool has had no inbound connection for 90 days: **retire**.
- The vendor of its HR system now sells it as a service: **repurchase**.
- The print scheduler runs on physical Linux servers and works well: **rehost**.
- The catalog runs on MySQL, and the team is tired of patching it: **replatform** to Amazon RDS for MySQL.
- The website needs a new design to release faster: **rehost now**, refactor later.

Be careful with an answer that applies one strategy to everything.

## Move the servers

**AWS Transform MGN**, formerly AWS Application Migration Service, rehosts servers to EC2. An agent copies each server's disks continuously, so the final switch takes minutes. Sources can be physical, virtual or in another cloud. For many target accounts, work from a delegated administrator account in its global view.

If operations must keep VMware Cloud Foundation (VCF), **Amazon Elastic VMware Service (EVS)** runs it in your VPC. You bring an active VCF subscription, and you still patch and upgrade VCF.

Test at least two weeks before cutover, in an isolated network. A test copy of a domain controller that can reach production may start answering real clients.

## Move the data

Do the arithmetic before choosing a tool: size in bits divided by the bandwidth you can really use.

- 6 TB over 200 Mbps takes about 3 days, so the network is fine.
- 60 TB over the same link takes about 28 days. With a two-week deadline, the first copy needs another route.

If the network is too slow, AWS Data Transfer Terminal lets Enterprise Support customers bring their own drives to an AWS site with fast connections. Then only the changes use your link.

For databases, AWS Database Migration Service (DMS) can do a full load, follow changes, or both. Following changes is called **change data capture (CDC)**. After a bulk load by another tool, CDC must start from the point of the export, not from the end of the import.

- **Same engine**, such as PostgreSQL to Aurora PostgreSQL: homogeneous data migrations use native tools and also move stored procedures.
- **Different engine:** convert the schema with DMS Schema Conversion, then move the data. A standard DMS task creates tables and primary keys, but not secondary indexes or foreign keys.
- **Windows file shares:** AWS DataSync can copy files with their NTFS permissions.

Plan the way back too. Before the new database takes writes, you can simply redirect traffic. After that, you need a copy that receives the new writes, or you lose them.

## Choose a replatform target

Ask what the application can't give up.

- **SQL Server features, less administration:** RDS for SQL Server. If the application needs operating system access, RDS Custom for SQL Server.
- **Full control:** SQL Server on EC2.
- **No more SQL Server licenses, and no rewrite:** Babelfish for Aurora PostgreSQL. It understands SQL Server's protocol and its T-SQL dialect, but not every feature, so run an assessment first.

For containers, AWS Transform needs the source code. Without it, rehost the server. If a workload is already a container, just deploy its image.

## Refactor in small steps

Two patterns replace a monolith one piece at a time. Both need access to the code.

- **Strangler fig:** a proxy in front of the monolith sends some requests to a new service. It works for calls that arrive from outside.
- **Branch by abstraction:** you add an abstraction layer inside the code, point the internal callers at it, and then swap what is behind it. It suits components deep inside.

If old internal code must still reach a service you extracted, an **anti-corruption layer** translates between the two. Remove it when the last old caller is gone. For a small application, a rewrite may be simpler.

## Modernize mainframe and Windows workloads

AWS Transform can turn COBOL into Java that does the same job. It can also describe each business function, so that you can design something new.

The hard part is a program that two applications share. If they move at different times, ask whether two copies may exist. If not, move the program and connect the application left behind through a message queue.

For Windows, order matters. Move .NET Framework code to modern .NET first. The AWS Transform job that converts SQL Server to Aurora PostgreSQL needs .NET 6 or later.

## Names that are out of date

Older material recommends services that new customers can't use now, including Migration Hub, Application Discovery Service and Refactor Spaces. Server Migration Service has shut down, and support for Snowball Edge ends on December 31, 2026, in commercial Regions. Use AWS Transform for discovery and planning.

## How to recognize it

- **"No application changes"** and a short cutover: rehost with MGN.
- **"Keep the VMware tools"**: relocate to Amazon EVS.
- **"No source code"**: rule out refactoring and AWS Transform containerization.
- **"Return without losing new transactions"**: a copy fed from the new database.
- **A size, a link speed and a deadline**: do the arithmetic first.
- **"Called only by other modules"**: branch by abstraction, not a proxy.

If two options work, find the constraint that only one meets.

## Official documentation

- [The 7 migration strategies](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)
- [Wave planning](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-portfolio-playbook/wave-planning.html)
- [AWS Transform discovery tool](https://docs.aws.amazon.com/transform/latest/userguide/discovery-tool-configure.html)
- [AWS Transform MGN](https://docs.aws.amazon.com/mgn/latest/ug/what-is-mgn.html)
- [Amazon EVS](https://docs.aws.amazon.com/evs/latest/userguide/what-is-evs.html)
- [Change data capture with DMS](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html)
- [Homogeneous data migrations](https://docs.aws.amazon.com/dms/latest/userguide/data-migrations.html)
- [Data Transfer Terminal](https://docs.aws.amazon.com/datatransferterminal/latest/userguide/what-is-dtt.html)
- [Cutover and rollback](https://docs.aws.amazon.com/prescriptive-guidance/latest/best-practices-migration-cutover/cutover-stage.html)
- [Babelfish for Aurora PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/babelfish.html)
- [Containerizing from source code](https://docs.aws.amazon.com/transform/latest/userguide/transform-containers.html)
- [Strangler fig pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html)
- [Branch by abstraction](https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/branch-by-abstraction.html)
- [Decoupling mainframe programs with a queue](https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-mainframe-decoupling-patterns/approach-3-decouple-by-using-a-message-queue.html)
- [SQL Server modernization](https://docs.aws.amazon.com/transform/latest/userguide/sql-server-modernization.html)
