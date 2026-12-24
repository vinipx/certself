---
title: Overview
---

# Domain overview

## What this domain tests

| Task | You should be able to |
|---|---|
| 2.1 Shared responsibility | Split tasks between AWS and you, and see how the split shifts by service |
| 2.2 Security and compliance | Know the compliance programme, artifacts and governance services |
| 2.3 Access management | Explain IAM users, groups, roles and MFA |
| 2.4 Security components | Name the security service for each job |

## Key concepts

**The shared responsibility model.** AWS is responsible for security *of* the cloud (facilities, hardware, software, networking). You are responsible for security *in* the cloud (data, IAM, OS, network settings). The split shifts as you use more managed services. See the [shared responsibility page](./shared-responsibility.md).

**IAM.** Users are people or applications; groups collect users; roles are assumed temporarily instead of long-lived keys. MFA adds a second factor. Root should be reserved for account-level tasks and protected with MFA.

**Security services.** GuardDuty finds threats, Inspector scans for vulnerabilities, WAF filters web traffic, Shield protects against DDoS, KMS manages encryption keys, Macie finds sensitive data, Security Hub gives a overall view, Artifact provides compliance reports.

**Compliance.** AWS runs its infrastructure through audits; you can download compliance reports from AWS Artifact. AWS Config and CloudTrail record what changed and who did it.

## How to decide

| If the situation says | Choose | Because |
|---|---|---|
| "Find a compliance report" | AWS Artifact | Artifact is where compliance reports live |
| "Detect malicious behaviour" | Amazon GuardDuty | GuardDuty is the threat detection service |
| "Filter malicious web requests" | AWS WAF | WAF is the web application firewall |
| "Encrypt data with keys I control" | AWS KMS | KMS is the managed key store |

## Official documentation

- https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html
- https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- https://docs.aws.amazon.com/compliance/shared-responsibility-model/index.html