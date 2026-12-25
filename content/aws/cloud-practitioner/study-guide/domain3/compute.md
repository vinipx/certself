---
title: Compute services
---

# Compute services

Compute is about running code or workloads. The exam wants you to know which service fits which kind of work, especially how much you want to manage.

## The main services

| Service | What it is | Best known for |
|---|---|---|
| Amazon EC2 | Virtual servers in the cloud | Full control over a server you manage |
| AWS Lambda | Code that runs on demand | No servers; you pay only while code runs |
| AWS Elastic Beanstalk | Deploys and scales your app for you | You hand over code, AWS handles the rest |
| Amazon Lightsail | A simple, fixed-price virtual server | Easy starting point, predictable pricing |
| AWS Outposts | AWS hardware in your own data center | Running AWS locally |

## EC2 purchasing options

How you pay for EC2 matters as much as which service you pick:

| Option | Use it when |
|---|---|
| On-Demand | You want short workloads with a fixed rate, no commitment |
| Savings Plans / Reserved Instances | You have a steady, predictable baseline and want a discount |
| Spot Instances | Your work can tolerate interruptions and you want the biggest discount |
| Dedicated Hosts / Instances | You have compliance or licensing needs that need isolated hardware |

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| "Run code in response to an event" | AWS Lambda | Event-driven code with no servers |
| "I need to configure the OS" | Amazon EC2 | EC2 gives you a server you control |
| "Fixed monthly budget, easy setup" | Amazon Lightsail | Predictable, simple pricing |
| "My batch job can be interrupted" | Spot Instances | Spot is the cheapest, interruption-tolerant option |

## Official documentation

- https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html
- https://aws.amazon.com/ec2/pricing/