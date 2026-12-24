---
title: Networking and content delivery
---

# Networking and content delivery

Networking is about how your resources connect and reach users. The exam wants you to know what each service does at a high level.

## The main services

| Service | What it is | Best known for |
|---|---|---|
| Amazon VPC | A logically isolated section of the cloud | Your own private network in AWS |
| Amazon CloudFront | A content delivery network | Delivering content to users with low latency |
| Amazon Route 53 | A scalable DNS web service | Turning domain names into IP addresses |
| Elastic Load Balancing | Distributes traffic across targets | Spreading traffic so no single target is overloaded |
| AWS Direct Connect | A dedicated network connection | A private line from your site to AWS |
| AWS VPN | Encrypted connections over the internet | Connecting your network to a VPC securely |

## Key ideas

- A **VPC** is your private network. You control IP ranges, subnets and routing.
- **Subnets** split a VPC. A public subnet is reachable from the internet; a private subnet is not.
- **Security groups** act as a firewall for instances; **network ACLs** act as a firewall for subnets.
- **CloudFront** caches content at edge locations so users get it faster.

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| "Isolate my resources in a private network" | Amazon VPC | A VPC is your isolated network |
| "Deliver content to users worldwide" | Amazon CloudFront | CloudFront is the CDN for low-latency delivery |
| "Translate a domain name" | Amazon Route 53 | Route 53 is AWS's DNS service |
| "Spread traffic across servers" | Elastic Load Balancing | A load balancer distributes incoming traffic |

## Official documentation

- https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html
- https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html