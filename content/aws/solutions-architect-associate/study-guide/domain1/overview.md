---
title: Overview
---

# Design Secure Architectures

**Exam weight: 30%**

## What this domain tests

| Task | You should be able to |
|---|---|
| 1.1 | Control who and what can reach AWS resources |
| 1.2 | Protect workloads and applications |
| 1.3 | Choose the right controls for data |

## Key concepts

**Give workloads roles.** A role supplies temporary credentials, so there is no stored secret to leak or rotate.

**Layer the network.** Security groups are stateful. Network ACLs are stateless, work at subnet level, and can deny as well as allow.

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| An application needs to call an AWS service | IAM role | No long-lived keys |
| Block one address range for a whole subnet | Network ACL | It supports deny rules |

## Study pages

- [Identity and access](./iam-access.md)
- [Protecting workloads and networks](./workload-security.md)
- [Protecting data](./data-protection.md)

## Official documentation

- [IAM roles for applications on EC2](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)
- [Network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)
