---
title: Compliance and responsible AI
---

# Compliance and responsible AI

An auditor asks for proof. A law says where data may sit. An AI agent can be talked into doing something it shouldn't. In each case, several AWS features look right, but each one controls only one thing.

**The rule:** name exactly what must be proven or prevented, then pick the control that acts on that. If two things are at stake, expect two controls.

## Evidence: whose control is it?

AWS secures the cloud itself, and you secure what you put in it. Evidence follows the same split.

- **AWS's own controls**, such as data center security: download the audit reports from **AWS Artifact**. They say nothing about your workloads.
- **Your resource settings:** an **AWS Config conformance pack**, a set of rules deployed together. An organization pack also covers accounts that join later. Deploy it in each Region.
- **Your manual controls**, such as staff training: **process checks** in the same pack.

Artifact also holds legal agreements. One accepted as an organization agreement in the management account covers current and future accounts. An agreement doesn't make every service suitable: health data covered by HIPAA, the US health privacy law, may go only into HIPAA eligible services.

AWS Audit Manager and CloudTrail Lake are closed to new customers, so don't choose them for a company starting now.

## Location: content, metadata or operators?

**Residency** is about where data sits. **Sovereignty** adds who operates the cloud and under whose law.

- **Content must stay in a Region:** an existing Region is enough, plus controls that deny other Regions. Check replication too, because a bucket in an approved Region can still copy to another one.
- **Metadata and operators must be in the EU:** the **AWS European Sovereign Cloud**. It is a separate partition, meaning an isolated part of AWS with its own accounts, identities and billing. Roles and S3 replication don't cross partitions.
- **The country has no Region:** AWS Outposts, Local Zones or Dedicated Local Zones. Check where backups go. By default, snapshots of volumes on an Outpost go to the Region.

Failover must obey the same rule as normal traffic. A recovery site in the wrong country breaks the law on the day you use it.

Encryption doesn't change where data sits, so a strong key doesn't answer a location rule.

## Records that nobody may delete

S3 Object Lock protects object versions, so the bucket needs versioning.

- **Compliance mode:** nobody, including the root user, can shorten the period or delete the version.
- **Governance mode:** people with a special permission can.
- **Legal hold:** no end date. It works independently of the retention period and stays until someone with permission removes it.

## AI controls: what does each one act on?

**Amazon Bedrock Guardrails** checks text. It can't know whether this user may take this action. That is authorization, and it belongs outside the model.

| Control | What it acts on | What it doesn't do |
|---|---|---|
| Content filters and denied topics | Harmful text, prompt attacks, banned subjects | Check facts or permissions |
| Contextual grounding | How well an answer matches a source | Prove that it follows your rules |
| Automated Reasoning checks | Whether an answer agrees with formal rules, and which ones | Stop prompt attacks, or work with streaming |
| Policy in AgentCore | Which tool calls are allowed, by user and input values | Control calls that bypass the gateway |
| Human approval | A single risky action | Scale to every small action |

Three details decide many designs:

1. **Coverage.** A guardrail attached to a Converse call (Bedrock's chat API) doesn't check tool results. Your application must send them through the `ApplyGuardrail` API.
2. **Layers.** Guardrails enforced for the organization, enforced for the account and named in the request all apply together. Bedrock policies at different levels of the organization don't add up: they resolve to one effective policy.
3. **Location.** The Standard tier of Guardrails uses cross-Region inference, so text can leave the source Region but stays in its geography. The Classic tier doesn't, but it supports only English, French and Spanish.

## Whose identity does the agent use?

When an agent calls another system, ask whom that system must see.

- **Only the agent:** client credentials.
- **The user, who may be asked for consent:** authorization code. This suits third-party services.
- **The user and the agent, with no new consent:** token exchange, if the identity provider supports it.

## What to log

**CloudTrail** records who did what and when. `InvokeModel` and `Converse` calls are management events. Model calls through the newer `bedrock-mantle` endpoint, knowledge base queries and guardrail checks are **data events**, which are off until you turn them on.

**Model invocation logging** stores the full prompts and responses. Use it when someone must read the text. Avoid it when copying that text creates a privacy problem.

## Example: a hotel booking agent

An agent reads guest emails and can change or cancel bookings. Before building it, the team writes a **threat model**: what are we building, what can go wrong, what will we do about it, and did it work? They find three risks, and each needs a different control.

1. A guest hides instructions in an email. The application screens the email with `ApplyGuardrail` before the model reads it.
2. The model is fooled anyway. A policy at the AgentCore gateway allows changes only to bookings under a set value, whatever the prompt says.
3. A cancellation is large and can't be undone. The workflow pauses until a manager approves.

Remove any one, and its risk stays open. Changing a guest's pillow preference needs no approval, because it is cheap and easy to undo.

For the pause, a Step Functions **Standard** workflow can wait for a **task token**, a code that identifies the waiting step and comes back with the decision. It must be returned by an identity in the workflow's own account. Set a timeout, so that a missing reviewer doesn't block the work.

## When the stricter option is wrong

- If only content must stay in the EU, a sovereign cloud adds a second landing zone for no benefit.
- If the auditor wants names and times, full prompt logs collect more than was asked.
- If every action needs approval, reviewers stop reading. Sort actions by impact and by how easily they can be undone.

## How to recognize it

- **"Not even the root user"**: compliance mode.
- **"Until the case ends"**: a legal hold.
- **"Operated only by EU residents"** or **"metadata must stay in the EU"**: the European Sovereign Cloud.
- **"AWS's own controls"**: Artifact. **"Our resources"**: Config.
- **"Show which rule supports the answer"**: Automated Reasoning.
- **"Whatever the model is persuaded to do"**: a policy outside the agent, not a better prompt.
- **"Who queried it, but not the text"**: CloudTrail data events.
- **"Before anything is built"**: a threat model, not a scanner.

## Official documentation

- [What is AWS Artifact?](https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html)
- [Organization conformance packs](https://docs.aws.amazon.com/config/latest/developerguide/conformance-pack-organization-apis.html)
- [Process checks](https://docs.aws.amazon.com/config/latest/developerguide/process-checks.html)
- [Audit Manager availability change](https://docs.aws.amazon.com/audit-manager/latest/userguide/audit-manager-availability-change.html)
- [Opening the AWS European Sovereign Cloud](https://aws.amazon.com/blogs/aws/opening-the-aws-european-sovereign-cloud/)
- [Recovery sites in approved locations](https://docs.aws.amazon.com/wellarchitected/latest/digital-sovereignty-lens/dsrel01-bp02.html)
- [S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html)
- [Automated Reasoning checks](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-automated-reasoning-checks.html)
- [Enforced guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-enforcements.html)
- [Guardrails tiers](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-tiers.html)
- [Policy in AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html)
- [AgentCore outbound authorization](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-outbound-auth.html)
- [Bedrock events in CloudTrail](https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html)
- [CloudTrail events for the bedrock-mantle endpoint](https://docs.aws.amazon.com/bedrock/latest/userguide/logging-cloudtrail-mantle.html)
- [Threat modeling](https://docs.aws.amazon.com/wellarchitected/latest/framework/sec01-bp06.html)
- [Step Functions service integration patterns](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html)
