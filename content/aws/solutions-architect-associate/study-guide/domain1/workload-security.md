---
title: Protecting workloads and networks
---

# Protecting workloads and networks

A web request can come from an allowed address, on an allowed port, and still carry an attack. A server can be safe from the internet and still send data out to the wrong place. No single control sees all of this, so AWS has many, and the exam asks which one fits.

**The rule: expose only the entry point, then match each control to what it can see.** Some controls see addresses and ports. Others see the content of a request, or suspicious activity in logs.

## Build the network in layers

A virtual private cloud (VPC) is your private network in AWS, divided into subnets. A subnet is **public** when its route table has a direct route to an internet gateway. Its name doesn't matter, and neither does whether its servers have public addresses.

For a typical web application, put the internet-facing load balancer in public subnets. Put the application and the database in separate private subnets.

Two filters then control the traffic:

- **Security groups** protect resources such as instances. They hold allow rules only and are *stateful*: replies are allowed automatically.
- **Network access control lists (ACLs)** protect whole subnets. They allow and deny, and the lowest-numbered matching rule wins. They are *stateless*: replies need their own rule.

Use security groups as the main control. Add a network ACL for broad rules, such as denying one hostile address range.

## Match the control to the job

| You need to | Use | It does not |
|---|---|---|
| Block one address range for a subnet | Network ACL deny rule | Read what is inside a request |
| Stop SQL injection or limit request floods | AWS WAF, a web application firewall | Attach to a Network Load Balancer |
| Absorb common network-level DDoS (flooding) attacks | AWS Shield Standard, on by default | Provide experts or cost credits |
| Get expert help and cost protection during DDoS attacks | AWS Shield Advanced | Cover a resource until you add protection to it |
| Apply the same WAF rules across an organization | AWS Firewall Manager | Work without AWS Organizations and AWS Config |
| Let servers reach only approved domain names | AWS Network Firewall | See traffic that isn't routed through it |
| Find unpatched software | Amazon Inspector | Look for attacks in progress |
| Spot signs of an attack in progress | Amazon GuardDuty | Scan for missing patches |

## Example: requests arrive, replies vanish

A team adds a custom network ACL to its web subnet. It allows inbound HTTPS on port 443. The security groups are correct, yet browsers time out.

Follow one connection from a browser at `203.0.113.10`:

| Direction | From | To |
|---|---|---|
| Request, inbound | `203.0.113.10`, port 50112 | Web server, port 443 |
| Reply, outbound | Web server, port 443 | `203.0.113.10`, port 50112 |

The reply goes *to* port 50112, a temporary port chosen by the browser, called an **ephemeral port**. The ACL doesn't remember the request, so it drops the reply.

The fix is an outbound rule that allows TCP ports 1024 to 65535 to the clients. Allowing outbound port 443 doesn't help, because 443 is where the reply comes *from*. Changing the security group doesn't help either: it already lets replies through.

## Give each connection the narrowest path

**Between tiers.** Let the database's security group accept traffic from the application's *security group*, not from an address range. The rule keeps working as Auto Scaling replaces servers, and it leaves out other machines in the same subnet.

**Out to the internet.** A public NAT gateway lets private servers start IPv4 connections, but outsiders can't start one back. For IPv6, use an egress-only internet gateway.

**To AWS services.** A VPC endpoint is a private path to a service:

- A *gateway endpoint* serves only Amazon S3 and DynamoDB, through route tables, at no additional charge.
- An *interface endpoint* has a private IP address in your subnet, and suits many more services. Its security group must allow HTTPS from the clients.

**To one service in another VPC.** AWS PrivateLink publishes a single service, and customers connect through an interface endpoint. It works even when address ranges overlap. VPC peering doesn't: it joins two whole networks and can't be created if their ranges overlap.

**From your own network.** AWS Site-to-Site VPN encrypts traffic with IPsec, a standard for securing network connections. AWS Direct Connect is a private line, but it isn't encrypted by default. To get both, run the VPN over Direct Connect.

**For administrators.** AWS Systems Manager Session Manager gives shell access with no open inbound port, no SSH keys and no bastion host (a server used only as a way in). In a subnet with no internet route, it needs interface endpoints for Systems Manager.

## Keep secrets and sign-in out of the code

Give applications an IAM role for AWS calls. For a database password that must rotate automatically, use AWS Secrets Manager and fetch the secret at run time. AWS Systems Manager Parameter Store can encrypt a value, but it has no built-in rotation.

For customers who sign in to your app, Amazon Cognito has two parts:

- A **user pool** answers "who is this?" and issues tokens.
- An **identity pool** answers "what can they reach in AWS?" and issues temporary credentials.

An app that uploads straight to S3 after sign-in usually needs both. For employees, use AWS IAM Identity Center.

## When the rule doesn't hold

- **A gateway endpoint works only from inside its VPC.** Servers that arrive over Direct Connect, VPN or peering can't use it. Give them an S3 interface endpoint, and keep the free gateway endpoint for traffic inside the VPC.
- **WAF on Amazon CloudFront can be bypassed.** If the load balancer behind it is public, attackers can call it directly. A CloudFront *VPC origin* lets the load balancer stay internal, in private subnets.
- **Not every NAT gateway sits in a public subnet.** A zonal public one does. The newer regional NAT gateway doesn't need one.

## How to recognize it

Look for the words that say what the control must see or do:

- **"Block" or "deny" an address range:** a network ACL. Security groups can't deny.
- **"SQL injection":** WAF.
- **"DDoS experts" or "bill spikes":** Shield Advanced.
- **"All accounts, including new ones":** Firewall Manager.
- **"Only approved domains":** Network Firewall.
- **"Vulnerabilities":** Inspector. **"Cryptomining" or "malicious addresses":** GuardDuty.
- **"Overlapping IP ranges" and one service:** PrivateLink.
- **"No inbound ports, no bastion":** Session Manager.

Then ask of each remaining option: can this control see the problem, and is it on the traffic's path?

## Official documentation

- [Infrastructure security in Amazon VPC](https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html)
- [Security group rules](https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html)
- [Custom network ACLs and ephemeral ports](https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html)
- [NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)
- [Regional NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html)
- [VPC endpoints for Amazon S3](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html)
- [AWS PrivateLink in multi-VPC networks](https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/aws-privatelink.html)
- [Private IP VPN over Direct Connect](https://docs.aws.amazon.com/vpn/latest/s2svpn/private-ip-dx.html)
- [Session Manager with VPC endpoints](https://docs.aws.amazon.com/systems-manager/latest/userguide/setup-create-vpc.html)
- [Resources that AWS WAF can protect](https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html)
- [AWS Shield Advanced capabilities](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-capabilities.html)
- [AWS Firewall Manager](https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html)
- [Domain lists in AWS Network Firewall](https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html)
- [CloudFront VPC origins](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html)
- [What is Amazon GuardDuty?](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html)
- [What is Amazon Inspector?](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html)
- [What is Amazon Cognito?](https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html)
- [Parameter Store and Secrets Manager compared](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html)
