---
title: Storage and databases
---

# Storage and databases

The exam asks you to tell storage types apart and pick the right database service. The key idea is what shape the data is in and how much you want to manage it.

## Storage

| Service | What it is | Best known for |
|---|---|---|
| Amazon S3 | Object storage for files | Storing and retrieving any amount of data from anywhere |
| Amazon EBS | Block storage for one instance | A disk attached to a single EC2 instance |
| Amazon EFS | A file storage service | Many instances sharing the same files |
| Amazon EC2 instance store | Block storage tied to an instance | Temporary block storage, lost when the instance stops |
| Amazon FSx | File systems for specific workloads | Managed file systems for particular uses |

## Databases

| Service | What it is | Best known for |
|---|---|---|
| Amazon RDS | Managed relational databases | SQL databases without managing servers |
| Amazon Aurora | A relational database built for the cloud | High performance, compatible with MySQL and PostgreSQL |
| Amazon DynamoDB | A key-value and document database | Single-digit millisecond performance at any scale |
| Amazon ElastiCache | An in-memory cache | Speeding up performance by keeping data in memory |
| Amazon Redshift | A data warehouse | Analytics across many data sources |

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| "Share files between many servers" | Amazon EFS | EFS lets many instances mount the same files |
| "A disk for one server" | Amazon EBS | EBS attaches to a single instance |
| "Store and serve files or websites" | Amazon S3 | S3 is object storage for files |
| "NoSQL, fastest at scale" | Amazon DynamoDB | DynamoDB is a key-value and document database |
| "Run analytics on lots of data" | Amazon Redshift | Redshift is a data warehouse for analytics |

## Official documentation

- https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html
- https://aws.amazon.com/s3/storage-classes/