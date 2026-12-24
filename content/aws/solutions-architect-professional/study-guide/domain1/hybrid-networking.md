---
title: Hybrid and multi-VPC networking
---

# Hybrid and multi-VPC networking

Many companies keep a data center, add dozens of virtual private clouds (VPCs) and buy other companies whose networks reuse the same addresses. Most connection options look reasonable on a diagram, but each has a hard limit.

**The rule:** first ask whether the two sides need a whole network or one service. Then check addresses, direction and what must happen when a link fails.

## Connecting VPCs

A CIDR block is a VPC's address range, such as `10.20.0.0/16`. Two networks that overlap can't simply route to each other.

| Option | Choose it when | Rule it out when |
|---|---|---|
| VPC peering | A few VPCs need full network access | Ranges overlap, or traffic must pass through one VPC to reach another |
| Transit gateway | Many VPCs and on-premises links meet in a Region | Ranges overlap |
| AWS Cloud WAN | Many Regions need the same segments, set by one policy | A few VPCs in one Region: it is more than you need |
| AWS PrivateLink | Consumers need one service, even with overlapping ranges | The provider must open connections to its consumers |
| VPC Lattice | Many services call each other across accounts, with access policies | You need general routing between networks |
| Shared subnets | Accounts in one organization run closely linked applications | The accounts must be isolated from each other |

Transit gateways can be peered between Regions, but you maintain static routes on each side.

If overlapping networks need access in both directions, use private NAT gateways with extra ranges that don't overlap. Better still, prevent the overlap: VPC IP Address Manager (IPAM) hands out ranges from pools, and a service control policy can deny any VPC that doesn't use one. IPAM monitoring only reports a clash.

## Reaching your data center

AWS Direct Connect is a private circuit. Site-to-Site VPN is an encrypted tunnel, often used as its backup.

**Losing a site.** Two Direct Connect connections in one location don't protect you if that location fails. Use at least two locations.

**Which path wins.** A transit gateway picks the most specific route first. Only when two routes cover the same range does the type of route matter.

**Example.** A transit gateway knows two ways to reach on-premises addresses:

- `10.20.0.0/16` through Direct Connect
- `10.20.5.0/24` through a VPN

Traffic to `10.20.5.9` uses the VPN, because `/24` is more specific. Traffic to `10.20.8.9` uses Direct Connect. If the VPN advertised only `10.20.0.0/16`, Direct Connect would carry everything until its route is withdrawn. Then the VPN would take over.

This works only if the VPN route is learned through BGP, the protocol routers use to exchange routes. A static route for the same range ranks above Direct Connect on a transit gateway. On a virtual private gateway, which serves a single VPC, Direct Connect wins instead.

**Encryption.** Private doesn't mean encrypted. MACsec protects the link between your device and the Direct Connect device, and stops there. For IPsec all the way to the transit gateway, run a VPN over Direct Connect. A private IP VPN does this without public addresses.

## Resolving names in both directions

Route 53 VPC Resolver answers DNS queries inside a VPC. Name each endpoint from the VPC's point of view:

- **Inbound endpoint:** your data center asks, AWS answers.
- **Outbound endpoint:** a VPC asks, your DNS servers answer. A forwarding rule says which domains to send.

One network account can own the endpoints and share the rules through AWS Resource Access Manager (RAM). On-premises servers can't skip the inbound endpoint by querying the VPC's own DNS address.

People also expect a private hosted zone to top up the public one. By default it replaces it: inside the VPC, a name missing from the private zone isn't looked up publicly.

## Moving data and messages

Ask who starts the transfer, and with which protocol.

- **Outsiders push files over SFTP:** AWS Transfer Family.
- **You copy a file server on a schedule:** AWS DataSync, with an agent on premises.
- **Applications need a mounted share backed by S3:** S3 File Gateway.
- **Applications need a block disk over iSCSI:** Volume Gateway.
- **Code speaks JMS or AMQP and can't change:** Amazon MQ. SQS has its own API, so it suits new code.

When a legacy system can't change, translate beside it. Lambda can't read an Amazon MQ broker in another account, so convert messages in the broker's account and send events across.

## Running containers on your own site

Decide by asking what must keep working when the link to AWS drops.

- **EKS Hybrid Nodes:** your machines, with the Kubernetes control plane in the Region. Needs a reliable link.
- **EKS Anywhere:** everything runs on your hardware, so it suits long disconnections. You operate the cluster.
- **EKS local clusters on Outposts:** AWS hardware at your site, for temporary disconnections.
- **ECS Anywhere:** good for jobs that process data or call out. It has no load balancer integration or service discovery.

## Inspecting traffic

A stateful firewall must see both directions of a flow. A transit gateway normally keeps traffic in the Availability Zone it came from, so a reply can reach a different firewall and be dropped. **Appliance mode**, set on the inspection VPC's attachment, keeps both directions together.

AWS Network Firewall is the managed choice. To keep third-party appliances, put them behind a Gateway Load Balancer. Either can attach to a transit gateway directly, so you don't have to build an inspection VPC.

## Adding IPv6

You add IPv6 beside IPv4. An IPv4-only subnet can't be converted to IPv6-only. Two outbound needs get confused:

- **IPv6 to IPv6 on the internet, outbound only:** an egress-only internet gateway. It translates nothing.
- **IPv6 to an IPv4-only system:** DNS64 plus a NAT gateway, which does the translation.

## Sending users to a Region

Route 53 answers with an address, and clients may cache it. AWS Global Accelerator gives you fixed addresses and moves new connections itself. Open connections stay on a failed endpoint until they time out.

Within Route 53, **latency** routing picks the fastest Region. **Geolocation** picks by where the user is, for example for content rights, and needs a default record for everyone else.

## How to recognize it

- **"Acquired company", "overlapping CIDR" and one API**: PrivateLink.
- **"Segments", "many Regions" and "no static routes"**: Cloud WAN.
- **"VPN is used although Direct Connect is healthy"**: compare prefix length, then look for a static route.
- **"IPsec" with "no public IP addresses"**: private IP VPN, not MACsec.
- **"Works in one zone, drops across zones"**: appliance mode.
- **"Disconnected for days"**: EKS Anywhere.
- **"Firewall allow list" or "UDP" with fast failover**: Global Accelerator.

If two options both connect, drop the one that gives more access than was asked for.

## Official documentation

- [How transit gateways work](https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html)
- [VPC peering basics](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html)
- [AWS PrivateLink in a multi-VPC network](https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/aws-privatelink.html)
- [What is AWS Cloud WAN?](https://docs.aws.amazon.com/network-manager/latest/cloudwan/what-is-cloudwan.html)
- [What is VPC Lattice?](https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html)
- [Enforcing IPAM with SCPs](https://docs.aws.amazon.com/vpc/latest/ipam/scp-ipam.html)
- [Direct Connect Resiliency Toolkit](https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html)
- [Private IP VPN over Direct Connect](https://docs.aws.amazon.com/vpn/latest/s2svpn/private-ip-dx.html)
- [Private hosted zone considerations](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html)
- [When DataSync needs an agent](https://docs.aws.amazon.com/datasync/latest/userguide/do-i-need-datasync-agent.html)
- [EKS deployment options](https://docs.aws.amazon.com/eks/latest/userguide/eks-deployment-options.html)
- [Transit gateway network function attachments](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-nf-fw.html)
- [DNS64 and NAT64](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-nat64-dns64.html)
- [Route 53 routing policies](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html)
- [How Global Accelerator works](https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html)
