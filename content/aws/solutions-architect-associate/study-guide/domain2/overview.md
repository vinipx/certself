---
title: Overview
---

# Design Resilient Architectures

**Exam weight: 26%**

## What this domain tests

| Task | You should be able to |
|---|---|
| 2.1 | Build loosely coupled systems that scale |
| 2.2 | Keep a system running when a component or zone fails |

## Key concepts

**Put a queue between parts that run at different speeds.** The queue keeps work safe while the slower side catches up.

**Know the two kinds of Multi-AZ in RDS.** An instance deployment has one standby for failover only. A cluster deployment has two standbys that can also serve reads.

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| Work can happen later, and none may be lost | Amazon SQS | It buffers spikes |
| The database must survive a zone failure | Multi-AZ | Automatic failover |

## Study pages

- [Decoupling and event-driven design](./decoupling.md)
- [High availability and scaling](./high-availability.md)
- [Disaster recovery and backup](./disaster-recovery.md)

## Official documentation

- [What is Amazon SQS?](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
- [Multi-AZ deployments in Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html)
