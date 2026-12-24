---
title: Storage and compute performance
---

# Storage and compute performance

A slow workload is easy to answer with something bigger. That often fails, because size may not be the limit. A larger disk doesn't help if the server can't use its speed, and a longer time limit doesn't make code run faster.

**The rule: work out how the data is reached and what the work is short of, then choose the service built for that.**

## Choose storage by how it is reached

There are three basic shapes:

- **Object storage** is reached through a web API. You read and write whole objects, or fetch parts of them. This is Amazon S3.
- **File storage** is a shared folder that many machines mount over a network protocol. Linux usually uses NFS and Windows usually uses SMB.
- **Block storage** looks like a disk attached to a server. Databases and boot disks use it.

| Need | Choose | Watch out for |
|---|---|---|
| Linux servers in several Availability Zones share files | Amazon EFS, a file system that grows and shrinks by itself | Not supported on Windows instances |
| Windows applications share files over SMB | Amazon FSx for Windows File Server | Not the choice for Linux high-performance computing |
| Linux compute cluster needs sub-millisecond, very high throughput access to data in S3 | Amazon FSx for Lustre, linked to the bucket | Its scratch file systems are for short-term work and are not replicated |
| On-premises applications write files, and AWS reads them as S3 objects | Amazon S3 File Gateway | Volume Gateway offers block volumes, not files |
| A disk for one server, kept when the server stops | Amazon EBS | An ordinary volume is not shared storage |
| The fastest temporary space | Instance store, disks physically in the host | Data is lost on stop, hibernate or terminate |

### Which EBS volume?

First look at the shape of the work. Many small, random reads and writes need IOPS (input/output operations per second), so use a solid-state (SSD) volume. Large files read from start to end need throughput, so a low-cost Throughput Optimized HDD (st1) volume can be enough.

Then choose between the two main SSD types:

- **gp3** suits most work. You can raise its IOPS, but its latency, the wait for each operation, stays in single-digit milliseconds.
- **io2** is for consistent latency under one millisecond, or for more IOPS than gp3 can reach.

### Moving large files in and out of S3

- **Large file or unreliable connection:** multipart upload sends parts in parallel and retries only the ones that fail.
- **Users far from the bucket:** S3 Transfer Acceleration brings the data into the AWS network at a nearby edge location.
- **Very high request rates:** spread objects over more prefixes, the first part of the object name. This raises the number of requests S3 can serve, not the speed of one upload.

## Choose compute by what the work is short of

For Amazon EC2, the instance family tells you what it has more of:

- **Compute optimized (C):** sustained processor work, such as video encoding.
- **Memory optimized (R):** large data sets held in memory.
- **Storage optimized (I):** heavy reading and writing on local disks.
- **Accelerated computing (such as G):** graphics processors (GPUs).
- **Burstable (T):** low average use with short peaks. It is a poor fit for a processor that is always busy.

If servers must exchange data very quickly, put them in a cluster placement group, which keeps them close together in one Availability Zone.

Other services take over more of the work:

- **AWS Lambda** runs short pieces of code. Its memory setting also controls processor power, so more memory can speed up a function that isn't short of memory.
- **AWS Batch** queues and schedules jobs. An array job starts many independent copies of one job. Batch can run them on AWS Fargate, which has no servers to manage, but jobs that need a GPU can't use Fargate. Give them an EC2 compute environment, or an Amazon ECS Managed Instances one, where AWS looks after the EC2 instances for you.
- **Code at the edge** runs near viewers. CloudFront Functions handles tiny, very frequent changes, such as rewriting a URL. Lambda@Edge handles longer work, third-party libraries, or access to the request body.

Scaling these up and down has its own page: see [High availability](../domain2/high-availability.md).

## Example: a fast disk that isn't fast

A team runs its own database on EC2. It needs 40,000 IOPS, with latency always under one millisecond.

They attach an io2 volume set to 40,000 IOPS. The database reaches only 12,000, because the instance type they chose can't send more than 12,000 IOPS to EBS. The instance and its volumes each have a limit, and the lower one wins.

They move to an instance type whose EBS limit is at least 40,000 IOPS, and keep the volume.

Two shortcuts fail as well. gp3 can reach 40,000 IOPS, but not the latency. Instance store is fast, but its data disappears when the instance stops.

## When the rule doesn't hold

- **Some EBS volumes can be shared.** Multi-Attach connects one Provisioned IOPS volume to up to 16 instances. They must be in the same Availability Zone, and the software must be built for shared disks. It doesn't replace EFS.
- **A Multi-AZ EBS volume isn't shared.** Its standby copy in a second zone can't be used until a failover.
- **Files and S3 are getting closer.** S3 Files offers a shared file system over a bucket. Mountpoint for Amazon S3 also shows a bucket as a folder, but it can't change existing files or lock them.
- **Older numbers may be wrong.** A standard Lambda function can now run for 30 minutes, not 15, and gp3 now reaches 80,000 IOPS, not 16,000. We don't know when exam questions will reflect this. Decide on the kind of work first, and on a limit last.

## How to recognize it

- **"Linux", "several Availability Zones", "same files":** EFS.
- **"Windows" or "SMB" shared storage in AWS:** FSx for Windows File Server.
- **"High-performance computing" with a data set in S3:** FSx for Lustre.
- **"On premises", "NFS or SMB", "as S3 objects":** S3 File Gateway.
- **"Short, unpredictable spikes" on EFS:** Elastic throughput. Provisioned throughput suits a need you already know.
- **"Consistent sub-millisecond" on a disk that must keep its data:** io2. Then check the instance's own limit.
- **"CPU-bound" Lambda function:** more memory, not a longer timeout.
- **"Thousands of independent jobs", each lasting hours:** AWS Batch. Add "GPU" and Fargate is out.

For each option left, ask: does it add what the work is short of, or more of something it already has?

## Official documentation

- [Choosing an AWS storage service](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-storage-service.html)
- [What is Amazon EFS?](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html)
- [Amazon EFS performance](https://docs.aws.amazon.com/efs/latest/ug/performance.html)
- [What is Amazon FSx for Lustre?](https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html)
- [What is FSx for Windows File Server?](https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html)
- [What is Amazon S3 File Gateway?](https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html)
- [Amazon EBS volume types](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html)
- [EBS Multi-Attach](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html)
- [EBS-optimized instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html)
- [Instance store data persistence](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html)
- [S3 Transfer Acceleration](https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html)
- [S3 multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)
- [EC2 instance types](https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-types.html)
- [Lambda memory](https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html)
- [Lambda timeout](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html)
- [When to use Fargate with AWS Batch](https://docs.aws.amazon.com/batch/latest/userguide/when-to-use-fargate.html)
- [When to use ECS Managed Instances with AWS Batch](https://docs.aws.amazon.com/batch/latest/userguide/when-to-use-ecs-managed-instances.html)
- [CloudFront Functions or Lambda@Edge](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html)
