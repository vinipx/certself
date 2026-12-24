---
title: Shared responsibility model
---

# The shared responsibility model

Security and compliance on AWS is a shared job. The model splits the work so you always know which side a task falls on. The exam tests this split, and how the split shifts as you use more managed services.

## The two sides

- **Security of the cloud** — AWS is responsible. This covers the regions, Availability Zones, edge locations and the hardware, software, networking and facilities that run them.
- **Security in the cloud** — you are responsible. This covers what you put into the cloud: your data, your IAM users and permissions, your operating system and network settings, and your firewall rules.

## How the split shifts

The more a service is managed by AWS, the less of the "in the cloud" work you do:

| Service | You still do | AWS does |
|---|---|---|
| Amazon EC2 | The guest OS, patches, software, firewall, IAM | The hypervisor and the physical host |
| Amazon RDS | Your data, IAM, security group settings, backups you configure | The OS and the database engine |
| AWS Lambda | Your code and IAM | Everything that runs the code |

The rule: the further up you move the stack, the more AWS takes care of, but you are always responsible for your data and your access.

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| "Patching the operating system" on EC2 | You | EC2 is virtual machines; the guest OS is yours |
| "Patching the database engine" on RDS | AWS | RDS is managed; the engine is AWS's job |
| "Who can read this bucket" | You | IAM and access are always yours |
| "Physical data centre security" | AWS | The facilities are AWS's responsibility |

## Official documentation

- https://docs.aws.amazon.com/compliance/shared-responsibility-model/index.html