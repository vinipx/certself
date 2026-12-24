---
title: Infrastructure as code and pipelines
---

# Infrastructure as code and pipelines

A change made by hand is hard to repeat, review or undo. Infrastructure as code (IaC) describes resources in files, and a pipeline moves each change through the same checks to production.

**The rule:** ask when each control acts and what it can see. Then pick the earliest one that covers the whole requirement.

## Choosing how to define infrastructure

AWS CloudFormation creates resources from a template and manages them as a group called a **stack**. The AWS Cloud Development Kit (CDK) lets you write the same thing in a language such as Python or TypeScript. It produces a template (this step is called synthesis) and deploys it through CloudFormation.

When the resources or stacks already exist, start from what has to change:

- **Resources are in no stack:** import them. The IaC generator can scan a Region and write the template.
- **Resources are in the wrong stack:** use stack refactoring. It moves them without changing them.
- **Someone edited resources by hand:** use a drift-aware change set. It compares the live state, the last deployment and the new template. A standard change set compares only the templates.

To share a value between stacks, decide how tightly to tie them. An **export** works within one account and Region, and its value can't change while another stack imports it. `Fn::GetStackOutput` crosses accounts and Regions and locks nothing, but consumers see a new value only at their next create or update.

## Choosing where a rule acts

| Control | When it acts | What it misses |
|---|---|---|
| CDK Aspect or synthesis check | While the template is built | Other apps, and developers who bypass it |
| CloudFormation Hook | Before CloudFormation or Cloud Control API changes a resource | Changes made in the console or directly through a service's API |
| Service control policy (SCP) | When a member account calls an AWS API, whichever tool it uses | The management account, and details the request doesn't expose to policies |
| AWS Config rule with remediation | After the change | The time between the change and the fix |

A Hook blocks only in FAIL mode; in WARN mode the operation continues. Proactive Config rules don't block either: they only evaluate.

One control is rarely enough. If people can still use the console, combine a check before deployment with one that corrects afterwards.

## Keeping secrets out of templates

A **dynamic reference** is a pointer in the template to a stored secret. CloudFormation reads the secret when it creates or updates the resource, so a later rotation goes unnoticed.

If the value rotates, pass the secret's ARN (its AWS identifier) and let the application read it while running. For a database password, Amazon RDS can create, store and rotate it for you.

## Deploying to many accounts

CloudFormation StackSets deploy one template to many accounts and Regions.

- **Service-managed permissions** work with AWS Organizations and can deploy to new accounts automatically. They never deploy to the management account.
- **Self-managed permissions** use roles that you create. They reach any account that has the role, and no others.

Choose service-managed for organization-wide baselines. Choose self-managed when a team must be confined to certain accounts, because a delegated administrator can deploy to the whole organization.

## Choosing pipeline behavior

AWS CodePipeline runs the stages, and AWS CodeBuild runs the builds. The execution mode decides what happens when changes arrive together:

- **SUPERSEDED** (the default): a newer change can replace one that is waiting.
- **QUEUED:** each change waits its turn, and none is skipped.
- **PARALLEL:** changes run independently, so use it when they don't share a target.

A pipeline that deploys to another account needs a role there, plus access to the artifact bucket and to its encryption key. The key must be customer managed.

Build once and promote the same artifact. A rebuild may pick up different dependencies, so you would release something you never tested.

Security checks answer different questions, and none replaces another. **Scanning** asks whether there are known vulnerabilities. **Signing** proves where code came from and that it hasn't changed. **Verification at deployment** refuses what isn't signed. For container images, signing alone blocks nothing.

## Testing changes to AI

Changing a prompt or model can lower quality without causing an error. Compare each version against a fixed set of examples before release.

- **Wrong passages found:** score retrieval by itself, using context relevance and coverage.
- **Answer strays from the passages:** score faithfulness.
- **Agent skips a step:** compare its tool calls with the expected sequence.

Online evaluation samples live traffic. It monitors a release, but it can't protect customers from it beforehand.

## Choosing how to release and go back

On Amazon ECS, the strategy decides who meets the new version first:

- **Rolling:** replaces tasks gradually, so old and new run together.
- **Canary:** sends a small share of traffic first, then the rest. It needs enough traffic to show a problem.
- **Blue/green:** switches all traffic at once while the old version stays ready. You pay for both during that time.

The ECS deployment circuit breaker notices tasks that fail to start or fail health checks. Healthy tasks can still return wrong results, so add Amazon CloudWatch alarms on application metrics.

Going back also depends on data. **Example.** Version 1 stores orders as plain text, and you want compressed records.

1. Release 2 reads both formats but still writes plain text.
2. Once every server runs release 2, release 3 starts writing compressed records.

If release 3 fails, release 2 can read everything. Going straight from version 1 to 3 would leave version 1 unable to read the new orders.

This matters less when nothing is stored or shared: then switching traffic back is enough.

## How to recognize it

- **"Before anything is created"**: a Hook in FAIL mode. If console changes count too, look for a second control.
- **"Without recreating"**: import for unmanaged resources, refactoring for resources already in stacks.
- **"New accounts, with no manual step"**: service-managed StackSets.
- **"None skipped"**: QUEUED mode.
- **"Never two versions at once"**: blue/green.
- **"Healthy, but returning errors"**: alarms, not the circuit breaker.
- **"Roll back without losing new data"**: compatible steps, not a restore.

Be suspicious of an option that names a real control but applies it too late.

## Official documentation

- [CDK best practices](https://docs.aws.amazon.com/cdk/v2/guide/best-practices.html)
- [IaC generator](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/generate-IaC.html)
- [Stack refactoring](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-refactoring.html)
- [Drift-aware change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/drift-aware-change-sets.html)
- [Fn::GetStackOutput](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-getstackoutput.html)
- [CloudFormation Hooks concepts](https://docs.aws.amazon.com/cloudformation-cli/latest/hooks-userguide/hooks-concepts.html)
- [Dynamic references to Secrets Manager](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references-secretsmanager.html)
- [StackSets delegated administrators](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html)
- [CodePipeline execution modes](https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html)
- [Cross-account pipelines](https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html)
- [Verifying signed images](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-signing-verification.html)
- [RAG evaluation metrics](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html)
- [ECS deployment alarms](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-alarm-failure.html)
- [Rollback safety during deployments](https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/)
