---
title: Overview
---

# Design High-Performing Architectures

**Exam weight: 24%**

## What this domain tests

| Task | You should be able to |
|---|---|
| 3.1 | Choose storage that performs and scales |
| 3.2 | Choose compute that stretches with demand |
| 3.3 | Choose the right database for the access pattern |
| 3.4 | Design networks that keep up |
| 3.5 | Move and transform data at speed |

## Key concepts

**Find the bottleneck first.** Slow reads, slow writes and distance each have a different fix.

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| Same content, viewers everywhere | CloudFront | Caches near the viewer |
| Heavy reads, small lag is fine | Read replica | Takes reads off the primary |
| The same query over and over | A cache | Skips the database |

## Study pages

- [Storage and compute performance](./storage-compute.md)
- [Database performance and caching](./databases.md)
- [Network performance and data ingestion](./network-ingestion.md)

## Official documentation

- [What is Amazon CloudFront?](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
- [Working with DB instance read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)
