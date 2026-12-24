---
title: Overview
---

# Design Cost-Optimized Architectures

**Exam weight: 20%**

## What this domain tests

| Task | You should be able to |
|---|---|
| 4.1 | Store data at the lowest sensible cost |
| 4.2 | Pay for compute the right way |
| 4.3 | Choose a cost-effective database |
| 4.4 | Avoid network charges you don't need |

## Key concepts

**Cheapest only counts if it meets every requirement.** Rule out options that break a constraint, then compare price.

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| Access pattern is unknown | S3 Intelligent-Tiering | Tiers objects for you |
| Batch work that can be interrupted | Spot Instances | Suited to flexible work, with a two-minute warning |
| Private subnets talk to S3 | Gateway endpoint | No additional charge |

## Study pages

- [Storage and database costs](./storage-database-cost.md)
- [Compute and network costs](./compute-network-cost.md)

## Official documentation

- [S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)
- [Spot Instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html)
- [Gateway endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)
