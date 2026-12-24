---
title: Identity architecture
---

# Identity architecture

A large organization has staff, applications, partners and servers, and all of them need access. Give each one a permanent password or access key and you soon can't tell who holds what.

**The rule:** let each caller prove who it is with something it already has, exchange that proof for short-lived credentials, then limit what those credentials can do.

## Choose by who is calling

Most answers follow from two facts: who the caller is, and what it can already present.

| Caller | What it has | Choose |
|---|---|---|
| Staff using many AWS accounts | A company login | IAM Identity Center |
| Customers of your application | A social, company or app login | Amazon Cognito |
| A pod on Amazon EKS (managed Kubernetes) | A Kubernetes service account | EKS Pod Identity, or IRSA where that can't run |
| A server outside AWS | An X.509 certificate | IAM Roles Anywhere |
| A pipeline outside AWS | An OIDC token | An IAM OIDC provider and a role |
| An AWS workload calling another cloud | An IAM role | IAM outbound identity federation |

OpenID Connect (OIDC) is a sign-in standard based on signed tokens. The last two rows are easy to confuse, so ask which side has to trust the other.

## Staff: one sign-in for many accounts

IAM Identity Center connects to your identity provider (IdP), the system that holds company logins. Two standards do different jobs:

- **SAML 2.0** proves who is signing in.
- **SCIM** copies users and groups from the IdP. The IdP decides when to send a change, so someone who has left may not disappear at once.

Neither one grants access. For that you assign a **permission set**, which Identity Center turns into a role in each account. To assign existing custom roles that differ by account, use account access manager, an IAM feature.

Only an **organization instance** can manage access to many accounts. An account instance can't.

Three requirements change the design:

- **Two companies merge.** One instance can connect several external IdPs. Usernames, emails and group names must be unique across them.
- **Access must survive a Regional problem.** Identity Center can replicate to another Region, but not with Active Directory as its source. Even with replication, AWS recommends a separate emergency route that you have tested.
- **Data access must be traced to a person.** Trusted identity propagation passes the user's identity between AWS services, so logs name the person as well as the role.

## Applications: sign-in is not permission

Three needs sound alike:

- **Who is this user?** A Cognito **user pool** signs them in and returns tokens.
- **Can the app call AWS directly?** An **identity pool** exchanges a token for temporary AWS credentials.
- **May this user edit this document?** Amazon Verified Permissions decides, using policies you write. It assumes that sign-in has already happened.

For user sign-in, prefer the OAuth 2.0 authorization code grant with PKCE, which protects the code if someone intercepts it. When no user is present, use client credentials.

On Amazon EKS, both options give each pod its own role. **Pod Identity** needs no trust policy change for each new cluster, but it runs only on Linux EC2 nodes in Amazon EKS. IAM roles for service accounts (**IRSA**) also covers places such as EKS Anywhere, and its trust policy must name each cluster's OIDC provider. Restrict access to the instance metadata service too, or pods may reach the node's role.

## Limits don't grant anything

These policies set a maximum. Something else must still allow the action.

| Limit | Applies to |
|---|---|
| Service control policy (SCP) | Principals (users and roles) in member accounts |
| Permissions boundary | One user or role, in every session |
| Session policy | One session of a role |

**Example.** A role's policy allows reading S3 and sending to SQS. Its boundary allows S3 and DynamoDB. The role can only read S3: SQS is outside the boundary, and nothing granted DynamoDB. A session policy that allows one S3 prefix narrows that session further, and other sessions don't change.

There is an exception inside one account. A resource-based policy that names a role *session* directly isn't limited by what the boundary or session policy merely leaves out. An explicit deny still wins.

## Crossing accounts

A request to another account needs an allow on both sides. There are two ways to do it:

- **Assume a role there.** The caller gives up its own permissions while it uses the new role. This works for any service.
- **Use a resource-based policy there.** The caller keeps its own permissions, which matters when one job touches both accounts. The service must support such policies.

If a role assumes another role, called role chaining, the session lasts one hour at most, even if the role allows longer.

When the caller is a vendor that serves many customers, require an **external ID** in the trust policy. The vendor creates a different one per customer. It isn't a password: it shows which customer the vendor is acting for.

## Data perimeters

A data perimeter is a set of coarse rules that keeps your identities, resources and networks together. Ask what belongs to you in the request you want to stop:

- **The identity is yours:** an SCP can limit it.
- **The resource is yours:** a resource control policy (RCP) can limit who reaches it.
- **Only the network is yours:** use a VPC endpoint policy. It sees only traffic that goes through that endpoint.

SCPs and RCPs don't affect the management account, and RCPs cover only some services. Leave room for AWS services that act for you.

IAM Access Analyzer finds access but blocks nothing. An **external** analyzer reports access from outside your trusted zone, and you need one in every Region you use. An **internal** analyzer shows who inside can reach a chosen resource. An **unused access** analyzer finds permissions to remove.

For private web applications, **AWS Verified Access** checks the user and the device on each request, without giving access to the network.

## Servers outside AWS

With IAM Roles Anywhere, you register a certificate authority (CA) as a **trust anchor**. Servers then exchange their certificates for temporary credentials. The CA can be your own.

A trust anchor covers the account, not one role. Put conditions in each role's trust policy that name the anchor and the expected certificate attributes. To block a revoked certificate, use certificate revocation lists. OCSP, the online check, isn't supported.

## How to recognize it

- **"Teams create their own roles, up to a ceiling"**: a permissions boundary required on every new role.
- **"Read here and write there in the same session"**: a resource-based policy.
- **"New projects need no policy change"**: attribute-based access control, which matches tags on the person and the resource. Control who can edit those tags.
- **"The attacker's own credentials"**: an endpoint policy.
- **"Device state on every request"**: Verified Access.

Be suspicious of an option that stores a long-term key, even if it rotates the key.

## Official documentation

- [Identity Center instances](https://docs.aws.amazon.com/singlesignon/latest/userguide/identity-center-instances.html)
- [Ways to manage account access](https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-accounts.html)
- [Connecting several identity providers](https://docs.aws.amazon.com/singlesignon/latest/userguide/connect-multiple-idps.html)
- [Identity Center in several Regions](https://docs.aws.amazon.com/singlesignon/latest/userguide/multi-region-iam-identity-center.html)
- [Trusted identity propagation](https://docs.aws.amazon.com/singlesignon/latest/userguide/trustedidentitypropagation-overview.html)
- [Cognito OAuth 2.0 grants](https://docs.aws.amazon.com/cognito/latest/developerguide/federation-endpoints-oauth-grants.html)
- [EKS Pod Identity](https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html)
- [Permissions boundaries](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)
- [Cross-account resource access](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)
- [Access for third parties](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html)
- [Data perimeters](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_data-perimeters.html)
- [IAM Access Analyzer](https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html)
- [How Verified Access works](https://docs.aws.amazon.com/verified-access/latest/ug/how-it-works.html)
- [IAM Roles Anywhere trust model](https://docs.aws.amazon.com/rolesanywhere/latest/userguide/trust-model.html)
- [Outbound identity federation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_outbound.html)
