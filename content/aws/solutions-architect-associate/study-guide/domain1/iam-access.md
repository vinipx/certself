---
title: Identity and access
---

# Identity and access

Every request to AWS raises two questions: who is calling, and what may they do? Most wrong designs answer one of them badly. They hand out a permanent key where a temporary one would do, or they use a policy that sets a limit and expect it to grant access.

**The rule: give every caller temporary credentials, then grant only what the job needs. Use separate policies to cap what anyone can ever be granted.**

## Decide how the caller proves who it is

AWS Identity and Access Management (IAM) offers users, which can hold permanent passwords and keys, and roles, which are taken on for a while and supply temporary credentials. Prefer roles:

- **Code running on AWS:** an IAM role attached to the instance, function or task.
- **Servers outside AWS that already have certificates:** IAM Roles Anywhere, which exchanges an X.509 certificate for a role's temporary credentials.
- **Employees who need many accounts:** AWS IAM Identity Center, connected once to the company's identity provider. A permission set describes the access for a job, and Identity Center creates the matching role in each assigned account.
- **Users of your own application:** Amazon Cognito. A user pool signs people in. An identity pool gives them temporary AWS credentials.
- **A vendor's account:** a role that trusts the vendor and requires an external ID, explained below.

The root user is an identity with full access, created with the account. (Accounts opened through the newer sign-up with an AWS Builder ID have none.) Keep it for the few tasks that nothing else can do. Turn on multi-factor authentication (MFA) and create no root access keys. In a large organization, centralized root access lets you delete the root credentials of member accounts altogether.

## Know which policies grant and which only limit

AWS Organizations groups accounts into organizational units (OUs), and some policies apply to whole OUs.

| Policy | Attached to | Grants access? | Use it to |
|---|---|---|---|
| Identity-based policy | User, group or role | Yes | Say what this caller can do |
| Resource-based policy | A resource, such as an S3 bucket | Yes | Say who can use this resource, including other accounts |
| Permissions boundary | One user or role | No | Cap roles that developers create themselves |
| Service control policy (SCP) | Organization, OU or account | No | Cap every user and role in member accounts, including root |
| Resource control policy (RCP) | Organization, OU or account | No | Cap access to resources in member accounts, whoever is calling |

Three rules combine them:

1. Everything starts denied, except for the root user.
2. A matching explicit deny beats any allow.
3. A limit never grants anything. An SCP that allows Amazon S3 gives nobody access to S3, so you still need a policy that grants it.

SCPs and RCPs cap every grant they apply to. A permissions boundary caps what identity-based policies grant. Within one account, a resource-based policy that names a user can grant access that the boundary leaves out, but an explicit deny in the boundary still wins.

## Example: one job, two accounts

A nightly job in account A (111111111111) uses the role `report-job`. It reads a table in account A and writes a file to a bucket in account B.

Account B adds this statement to its bucket policy:

```json
{
  "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::111111111111:role/report-job" },
  "Action": "s3:PutObject",
  "Resource": "arn:aws:s3:::reports-example/*"
}
```

The job still fails, because account A has not agreed yet. The role also needs an identity-based policy that allows `s3:PutObject` on the same bucket. Across accounts, **both sides must allow the request**.

Why not assume a role in account B? While using that role, the job would lose its account A permissions, so it could not read the table in the same step. A bucket policy lets it keep them.

If every account in the organization must write to the bucket, don't list the accounts. Add a condition on `aws:PrincipalOrgID`, which matches any caller from your organization, including accounts added later.

## When the rule doesn't hold

- **Within one account, one allow is usually enough.** An identity-based or a resource-based policy can grant access alone. Role trust policies, which say who may assume a role, and AWS KMS key policies are exceptions: they must allow the caller themselves.
- **SCPs have blind spots.** They don't affect the organization's management account, or callers from outside the organization. To block outsiders from your buckets, use an RCP. RCPs work only for a list of supported services, and they don't cover the management account's resources.
- **A trusted account is not a trusted customer.** A monitoring vendor may use one AWS account for all its customers. Another customer could give the vendor your role's address and see your data. This is the confused deputy problem. The vendor gives each customer a unique external ID, and your role's trust policy requires it. The ID is not a secret.
- **Some tools can't use roles.** Access keys are then the fallback, not the design to start from.

## Controls that are easy to confuse

- **Permissions boundary or SCP?** Both are ceilings. To let developers create roles safely in one account, allow role creation only when a boundary is attached. An SCP would limit everyone in the account.
- **Organizations or AWS Control Tower?** Organizations provides accounts, OUs and policies. Control Tower builds on it with a ready-made setup, standard account creation and ongoing checks.
- **AD Connector or AWS Managed Microsoft AD?** AD Connector passes sign-ins to your own Active Directory and stores nothing in AWS. Managed Microsoft AD runs a real directory in AWS.
- **Roles per project or tags?** If projects arrive every week, use attribute-based access control: one policy allows access when the caller's project tag matches the resource's tag.

## How to recognize it

Find the words that say who is calling and how far the control must reach:

- **"Even account administrators" or "all accounts":** an SCP. For a Region limit, exempt global services such as IAM.
- **"Outside the organization" and "any bucket policy":** an RCP.
- **"Developers create their own roles":** a permissions boundary.
- **"Third-party vendor":** a role with an external ID.
- **"Existing corporate sign-in" and many accounts:** IAM Identity Center.
- **"Accounts are added often":** a condition on the organization ID.
- **"Reduce permissions to what the role has used":** IAM Access Analyzer policy generation, which reads the role's activity in AWS CloudTrail.

Then cross out options that store a long-term key, and options that expect a limit to grant access.

## Official documentation

- [How AWS evaluates allow and deny](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html)
- [Cross-account policy evaluation](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic-cross-account.html)
- [Cross-account resource access](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)
- [Permissions boundaries](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)
- [Service control policies](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)
- [SCPs and RCPs compared](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_authorization_policies.html)
- [Access for third parties](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html)
- [Identity providers and federation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers.html)
- [IAM Identity Center](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html)
- [IAM Roles Anywhere](https://docs.aws.amazon.com/rolesanywhere/latest/userguide/introduction.html)
- [Attribute-based access control](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html)
- [Sign-up options and the root user](https://docs.aws.amazon.com/accounts/latest/reference/sign-up-for-aws.html)
- [Root user best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html)
- [AWS Control Tower](https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html)
- [Access Analyzer policy generation](https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-policy-generation.html)
