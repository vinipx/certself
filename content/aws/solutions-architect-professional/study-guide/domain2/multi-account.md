---
title: Multi-account governance
---

# Multi-account governance

One AWS account is easy to watch. With two hundred, each team has its own administrator, and any of them can switch off a log or open a network. You need rules that local administrators can't undo, and one place to see results.

**The rule:** set each control as high as it applies, run it from a delegated account, and keep workloads out of the management account.

## Lay out the accounts first

AWS Organizations groups accounts into **organizational units** (OUs). Group them by the controls they need, not by the company chart, because policies attach to OUs. AWS suggests Security, Infrastructure, Workloads and Sandbox.

The **management account** owns the organization, and SCPs don't limit it. So make a member account the **delegated administrator** for each security service.

**AWS Control Tower** builds and maintains a landing zone: a ready-made set of accounts, OUs and controls. Its controls work in three ways:

- **Preventive** controls block the action.
- **Detective** controls report a problem after it exists.
- **Proactive** controls check a resource before it is created, but only if CloudFormation creates it.

Being in an OU isn't the same as being **enrolled**. An account moved into a registered OU inherits its SCPs, but gets the baseline and detective controls only when enrolled. Auto-enrollment can do that on each move. It doesn't support accounts that already have AWS Config resources.

To customize new accounts, look at the team's tools. Account Factory Customization applies one blueprint per account, with no pipeline to run. Customizations for AWS Control Tower deploys CloudFormation templates and policies. Account Factory for Terraform suits teams that work in Git and need layers of settings.

## Choose the policy type

Ask what you are limiting: a caller, a resource, or a service's setting.

| Type | What it limits | Applies to outside callers? | Applies to the management account? |
|---|---|---|---|
| Service control policy (SCP) | What users and roles in member accounts may do | No | No |
| Resource control policy (RCP) | Access to resources in member accounts | Yes | No |
| Declarative policy | How a service is configured, such as blocking public access to VPCs | Yes: the setting holds whoever calls | Yes |

SCPs and RCPs don't grant anything, and they don't affect service-linked roles, which AWS services use to act for you. A declarative policy does bind those roles, and it keeps working when the service adds new APIs. RCPs cover a list of services that keeps growing, so check it.

**Example.** The root and every OU allow all actions. The Workloads OU also has an SCP that denies creating internet gateways. One account in it needs a gateway, so its owner attaches an SCP to the account that allows the action. Nothing changes:

1. An action needs an allow at every level, from the root down to the account.
2. One deny at any level is final.

The fix is to move the account to another OU, or to write the exception into the deny itself.

Try a new SCP or RCP on a small OU first. Look at service last accessed data before an SCP, and at access-denied errors in CloudTrail for an RCP.

## Bring logs and findings together

Start with what the reader needs to see:

- **Who called which API:** an AWS CloudTrail organization trail. Member accounts can see it but can't stop it.
- **Application logs from many accounts:** a CloudWatch Logs centralization rule. It copies new data only.
- **Raw security logs in one format:** Amazon Security Lake. It stores them in your S3 buckets in the Open Cybersecurity Schema Framework (OCSF), so different tools can read them. Rollup Regions collect data from the Regions you choose.
- **Threats:** Amazon GuardDuty.
- **Findings from several services:** AWS Security Hub. Its sibling, **Security Hub CSPM**, checks accounts against security standards. They are two products.

Both work with findings, not raw logs.

AI calls need extra care. CloudTrail shows that someone called an Amazon Bedrock model, not what they wrote. Prompt text needs **model invocation logging**, which is off by default and set for each account and Region.

Many of these services are Regional. GuardDuty and Security Lake need the same delegated administrator in every Region, and "on" in one Region says nothing about the next.

## Share instead of copying

AWS Resource Access Manager (RAM) lets one account own a resource and others use it. Share with an OU, and accounts gain or lose access as they join or leave it. Turn on organization sharing from RAM itself, or sharing fails.

Subnets can be shared only inside the organization. Transit gateways, prefix lists and Route 53 Resolver rules can go to any account.

In a **shared VPC**, the owner controls subnets, routes, network ACLs and gateways. Participants control what they launch and their security groups. This saves address space and keeps the network with one team. Choose separate VPCs on a transit gateway when teams need to own their routing or be isolated by network.

## Check compliance, then repair

AWS Config records how resources are set up and tests them against rules. Keep three jobs apart:

- **See:** an aggregator gives a read-only view of many accounts. It can't deploy anything.
- **Deploy:** an organization conformance pack puts a set of rules in every account, including new ones. Each account must be recording with Config, and you deploy in each Region.
- **Repair:** a remediation action runs a Systems Manager Automation document. You can include it in the pack.

Control Tower's own detective controls don't accept remediation. Remediation also comes after the fact, so if a violation must never happen, use a preventive control.

For Security Hub CSPM, AWS now recommends declarative policies over central configuration. They don't run side by side: once the first policy governs an account, central configuration ends for the whole organization. Import the old settings before that.

## Find weaknesses, then patch them

**Amazon Inspector** finds vulnerabilities. **Patch Manager**, part of AWS Systems Manager, installs fixes. One doesn't replace the other.

Patch Manager works only on nodes that Systems Manager manages. Inspector can also scan without an agent, by reading EBS snapshots of eligible instances. Its hybrid mode uses both methods.

A **patch baseline** says which patches are approved, and when. Predefined baselines can't be edited, so a different delay needs a custom one. A **patch policy** applies baselines and schedules across accounts and Regions.

## How to recognize it

- **"Partners use roles in their own accounts"**: an RCP, not an SCP.
- **"Including services launched later"**: an SCP that lists what is allowed, in place of `FullAWSAccess`.
- **"As AWS adds features"** or **"even a service-linked role"**: a declarative policy.
- **"One open format for the SIEM"** (a tool that searches security events): Security Lake.
- **"Little address space, one network team"**: shared subnets.
- **"Repaired without tickets"**: a conformance pack with remediation.
- **"No agent may be installed"**: agentless scanning.

Be suspicious of an option that only reports when the requirement says "prevent", or that asks each account to do its own setup.

## Official documentation

- [Management account best practices](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_best-practices_mgmt-acct.html)
- [Control Tower control behavior](https://docs.aws.amazon.com/controltower/latest/controlreference/control-behavior.html)
- [Automatic account enrollment](https://docs.aws.amazon.com/controltower/latest/userguide/account-auto-enrollment.html)
- [Account Factory for Terraform customizations](https://docs.aws.amazon.com/controltower/latest/userguide/aft-account-customization-options.html)
- [How SCPs are evaluated](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_evaluation.html)
- [Resource control policies](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html)
- [Declarative policies](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_declarative_policies.html)
- [Organization trails](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html)
- [CloudWatch Logs centralization](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogs_Centralization.html)
- [Security Lake](https://docs.aws.amazon.com/security-lake/latest/userguide/what-is-security-lake.html)
- [Bedrock model invocation logging](https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html)
- [What you can share with RAM](https://docs.aws.amazon.com/ram/latest/userguide/shareable.html)
- [Shared VPC responsibilities](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-share-limitations.html)
- [Organization conformance packs](https://docs.aws.amazon.com/config/latest/developerguide/conformance-pack-organization-apis.html)
- [Security Hub CSPM policies and central configuration](https://docs.aws.amazon.com/securityhub/latest/userguide/orgs-policies-and-central-config.html)
- [Inspector scans of EC2](https://docs.aws.amazon.com/inspector/latest/user/scanning-ec2.html)
- [Patch policies](https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-policies.html)
