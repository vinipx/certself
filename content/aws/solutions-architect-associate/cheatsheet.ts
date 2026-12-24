import type { CheatsheetItem } from '@site/src/lib/types';

const items: CheatsheetItem[] = [
  {
    id: 1, domain: 1, tag: 'Access', title: 'Give workloads roles, not keys',
    body: 'Attach a role to the instance, function or task and scope its policy to the exact actions and resources.\n\nIf an option stores an access key anywhere, it is almost always wrong.',
    code: `{
  "Effect": "Allow",
  "Action": "s3:GetObject",
  "Resource": "arn:aws:s3:::invoices-example/*"
}`,
  },
  { id: 2, domain: 2, tag: 'Databases', title: 'Failover or read scaling?', body: 'Needs to survive an outage: Multi-AZ.\nNeeds more read capacity: read replica.\nNeeds both in one deployment: Multi-AZ DB cluster.' },
  { id: 3, domain: 3, tag: 'Caching', title: 'Cache as close to the user as you can', body: 'Same files for everyone: CloudFront.\nRepeated database reads: ElastiCache.\nRepeated DynamoDB reads: DAX.' },
  { id: 4, domain: 4, tag: 'S3', title: 'Pick a storage class by access pattern', body: 'Frequent: Standard.\nUnknown or changing: Intelligent-Tiering.\nInfrequent, needed in milliseconds: Standard-IA (30-day minimum) or Glacier Instant Retrieval (90-day minimum).\nArchive, minutes to hours: Glacier Flexible Retrieval (90-day minimum).\nArchive, hours: Glacier Deep Archive (180-day minimum).' },
  // 1c
  { id: 11, domain: 1, tag: 'Encryption', title: 'Pick a KMS key by who must control it', body: 'You must edit the policy, disable the key, choose the rotation period or share across accounts: customer managed.\nYou only need its use logged in CloudTrail: AWS managed is enough.\nNo control or audit needed: AWS owned, free.\n\nException: if the rule demands a single-tenant HSM in AWS, use a CloudHSM key store.' },
  { id: 12, domain: 1, tag: 'S3', title: 'Pick a delete protection by who must be stopped', body: 'Accidents: Versioning.\nMost users, with a bypass for a few: Object Lock, governance mode.\nEveryone, including root, for a fixed period: Object Lock, compliance mode.\nNo known end date: legal hold, which permitted users can remove.\nA set period that starts at a future event: variable retention with an event hold.\n\nObject Lock needs Versioning. It does not delete anything when the period ends.' },
  { id: 13, domain: 1, tag: 'Encryption', title: 'Know where the load balancer decrypts', body: 'Application Load Balancer, HTTPS listener: at the load balancer, even with HTTPS targets.\nNetwork Load Balancer, TLS listener: at the load balancer.\nNetwork Load Balancer, TCP listener on 443: only on the targets, which hold the certificate.' },
  // 2a
  { id: 14, domain: 2, tag: 'API Gateway', title: 'Start with an HTTP API, move up for a reason', body: 'Simple, lower-priced front for Lambda or HTTP backends: HTTP API.\nPer-client limits with API keys and usage plans, AWS WAF on the API, or built-in caching: REST API.\nBackend sends messages without being asked: WebSocket API.\n\nLambda, JWT checks and custom domains do not decide it: HTTP and REST APIs support all three.' },
  { id: 15, domain: 2, tag: 'Messaging', title: 'SQS numbers worth knowing', body: 'Visibility timeout: 30 seconds by default, 12 hours at most.\nRetention: 4 days by default, 14 days at most.\nLong polling: wait up to 20 seconds, for fewer empty responses and lower cost.\nMessage size: up to 1 MiB. Put larger data in S3 and send a pointer.\n\nWith a Lambda trigger, set the visibility timeout to at least six times the function timeout.' },
  {
    id: 16, domain: 2, tag: 'Messaging', title: 'Scale queue workers on backlog per instance',
    body: 'Track the waiting messages each instance has, not CPU or total queue length.\n\nCPU can stay low when workers wait on another system.',
    code: `backlog per instance = visible messages / running instances
target = acceptable delay / average processing time

Example: 600 s allowed / 20 s per message = 30 messages`,
  },
  // 3b
  { id: 26, domain: 3, tag: 'Databases', title: 'Pick a database by access pattern', body: 'Lookups by key at huge scale: DynamoDB.\nJoins and transactions: RDS or Aurora.\nAnalytics over large volumes: Redshift.\nRelationships between items: Neptune.\nMongoDB workloads: DocumentDB. Cassandra workloads: Keyspaces.' },
  { id: 27, domain: 3, tag: 'Databases', title: 'Scale the part of Aurora that is under pressure', body: 'Reads rise and fall: Aurora Auto Scaling adds and removes replicas. It never resizes the writer.\nReads and writes surge without warning: Aurora serverless, with a minimum and maximum capacity.\nSteady load: provisioned instances.' },
  { id: 28, domain: 3, tag: 'Databases', title: 'Choose RDS storage by latency first', body: 'Consistent sub-millisecond latency: io2 Block Express.\nSingle-digit milliseconds is enough: gp3. Above a size threshold (400 GiB for most engines), you can set IOPS separately from size.\n\nThe instance class has its own IOPS limit, so fast storage on a small instance is still capped.' },
  // 4a
  {
    id: 32, domain: 4, tag: 'S3', title: 'Clean up a versioned bucket with two lifecycle actions',
    body: 'Expire noncurrent versions, and abort incomplete multipart uploads.\n\nAn expiration rule for current objects only adds a delete marker. The data stays, and so does the charge.',
    code: `{
  "Rules": [{
    "ID": "remove-hidden-storage",
    "Status": "Enabled",
    "Filter": {},
    "NoncurrentVersionExpiration": { "NoncurrentDays": 30 },
    "AbortIncompleteMultipartUpload": { "DaysAfterInitiation": 7 }
  }]
}`,
  },
  { id: 33, domain: 4, tag: 'Databases', title: 'Fix the bottleneck, not the instance size', body: 'Same expensive query, slightly old results are fine: ElastiCache.\nToo many connections, light queries: RDS Proxy.\nSQL app that is idle at irregular times: Aurora serverless with a minimum of 0 capacity units.\nTotals over billions of rows: Redshift.' },
  { id: 34, domain: 4, tag: 'Cost', title: 'Pick the cost tool by the job', body: 'Get a warning before a limit is passed: AWS Budgets, with a forecast alert.\nExplore past spending: Cost Explorer.\nGet every line item in an S3 bucket: Cost and Usage Report (CUR 2.0), created in AWS Data Exports.' },
  // 1a
  { id: 5, domain: 1, tag: 'Access', title: 'Pick a guardrail by what it must cap', body: 'Everyone in member accounts, including root: SCP.\nResources in member accounts, whoever is calling: RCP.\nOne user or role, such as roles that developers create: permissions boundary.\n\nNone of them grants access. SCPs and RCPs skip the management account.' },
  { id: 6, domain: 1, tag: 'Access', title: 'Pick a sign-in method by who is calling', body: 'Employees, many accounts: IAM Identity Center.\nUsers of your app: Cognito.\nServers outside AWS with certificates: IAM Roles Anywhere.\nA CI/CD pipeline outside AWS: OIDC federation to a role.\nA vendor: a role with an external ID.' },
  {
    id: 7, domain: 1, tag: 'Access', title: 'Across accounts, both sides must allow',
    body: 'The resource\'s policy must allow the caller, and the caller\'s own IAM policy must allow the action.\n\nException: within one account, either is usually enough. KMS key policies and role trust policies must always allow the caller.\n\nThis bucket policy statement covers every account in an organization, including ones added later.',
    code: `{
  "Effect": "Allow",
  "Principal": "*",
  "Action": "s3:PutObject",
  "Resource": "arn:aws:s3:::central-logs-example/*",
  "Condition": {
    "StringEquals": { "aws:PrincipalOrgID": "o-exampleorgid" }
  }
}`,
  },
  // 1b
  { id: 8, domain: 1, tag: 'Networking', title: 'Pick a firewall by what it must read', body: 'Addresses and ports, allow only: security group.\nAddresses and ports, with deny: network ACL.\nContent of incoming web requests: AWS WAF.\nDomain names of outgoing traffic: AWS Network Firewall.\n\nTo apply WAF rules to every account, including new ones, use AWS Firewall Manager.' },
  { id: 9, domain: 1, tag: 'Networking', title: 'Pick a private connection by how much it must open', body: 'S3 or DynamoDB from inside the VPC: gateway endpoint, no additional charge.\nMost other AWS services, or S3 from on premises: interface endpoint.\nOne service of yours for other VPCs: AWS PrivateLink, even with overlapping IP ranges.\nTwo whole VPCs: peering, only if no ranges overlap. It does not pass traffic on to a third VPC.' },
  { id: 10, domain: 1, tag: 'Access', title: 'Reach private servers without opening a port', body: 'Use Systems Manager Session Manager: no inbound ports, SSH keys or bastion host, and access is controlled by IAM.\n\nThe agent on the server connects out over HTTPS. With no internet route, add interface endpoints for Systems Manager. A gateway endpoint cannot do this.' },
  // 2b
  { id: 17, domain: 2, tag: 'Scaling', title: 'Pick a scaling policy by how load changes', body: 'Unexpected changes: target tracking. It reacts after load moves.\nKnown times, and you will maintain them: scheduled scaling.\nRepeating pattern and slow-starting servers: predictive scaling, with its pre-launch setting so that servers start before the hour.\n\nPredictive scaling never removes capacity, so keep target tracking beside it. If policies disagree, the group uses the largest capacity.' },
  { id: 18, domain: 2, tag: 'Databases', title: 'Typical RDS failover times', body: 'Multi-AZ DB instance: 60 to 120 seconds.\nMulti-AZ DB cluster: under 35 seconds.\nRead replica: no automatic failover. You promote it yourself.\n\nIf the application is slow to notice the new primary and its code can\'t change, add RDS Proxy.' },
  { id: 19, domain: 2, tag: 'Deployment', title: 'Replace servers, don\'t patch them', body: 'Build a new AMI, add it to a new launch template version, then run an instance refresh with auto rollback.\n\nUse a numbered template version: rollback doesn\'t work with $Latest or $Default.\nYou can roll back only while the refresh is running. Once it has finished, start a new one.' },
  // 2c
  { id: 20, domain: 2, tag: 'Recovery', title: 'Pick the cheapest strategy that meets both numbers', body: 'RPO in hours, RTO up to a day: backup and restore.\nRPO in minutes, RTO in tens of minutes: pilot light.\nRPO in seconds, RTO in minutes: warm standby.\nBoth near zero: multi-site active-active.\n\nWhichever you pick, keep point-in-time backups too: replication also copies mistakes.' },
  { id: 21, domain: 2, tag: 'Databases', title: 'Pick a cross-Region database by who must write', body: 'Every Region writes, key-value data: DynamoDB global tables.\nOne Region writes, relational data, seconds of loss: Aurora Global Database.\nRDS engine, minutes of loss: cross-Region read replica, promoted in a disaster.\n\nIn the default mode of global tables, the last write to an item wins.' },
  { id: 22, domain: 2, tag: 'Recovery', title: 'Know what does not reach the second Region by itself', body: 'S3 objects older than the replication rule: run S3 Batch Replication.\nAMIs: copy them before you need them.\nService quotas: request them in the recovery Region, sized for full production load.\nInfrastructure: deploy one CloudFormation template to both Regions with StackSets.' },
  // 3a
  { id: 23, domain: 3, tag: 'Storage', title: 'Pick shared file storage by who mounts it', body: 'Linux servers across zones: EFS.\nWindows applications over SMB: FSx for Windows File Server.\nLinux high-performance computing with data in S3: FSx for Lustre.\nLinux and Windows together, or a move from NetApp: FSx for NetApp ONTAP.\nOn-premises applications, with the files kept as S3 objects: S3 File Gateway.' },
  { id: 24, domain: 3, tag: 'S3', title: 'Speed up S3 by what is slow', body: 'Long distance to the bucket: Transfer Acceleration.\nLarge uploads: multipart upload, recommended from 100 MB.\nLarge downloads: fetch byte ranges in parallel.\nToo many requests for one prefix: spread objects over more prefixes.\nCompute that needs single-digit millisecond access: S3 Express One Zone, in the same Availability Zone.' },
  { id: 25, domain: 3, tag: 'Compute', title: 'Pick an EC2 family by what runs out first', body: 'Processor, all the time: compute optimized (C).\nMemory: memory optimized (R).\nLocal disk speed: storage optimized (I).\nGPU work: accelerated computing (such as G).\nLow average use with short peaks: burstable (T).\n\nT is a poor fit for a processor that is always busy.' },
  // 3c
  { id: 29, domain: 3, tag: 'Networking', title: 'Pick a network link by what it must join', body: 'A few VPCs, lowest cost: VPC peering.\nMany VPCs, or any-to-any routing: one transit gateway per Region.\nTransit gateways in two Regions: peer them and add static routes.\nOn premises, over the internet: Site-to-Site VPN, encrypted.\nOn premises, consistent performance: Direct Connect. Run a VPN over it if traffic must be encrypted.' },
  { id: 30, domain: 3, tag: 'Analytics', title: 'Pick a data processing service by how much you want to run', body: 'SQL on files in S3, nothing to load: Athena.\nScheduled conversion jobs and a table catalog: Glue.\nSpark or Hive without a cluster: EMR Serverless.\nHBase, or your own software and settings on the nodes: EMR on EC2.\nComplex joins across many very large tables: Redshift.' },
  {
    id: 31, domain: 3, tag: 'Networking', title: 'Work out the transfer time before choosing a tool',
    body: 'If the result misses the deadline, you need more bandwidth. DataSync fills a line but can\'t widen it.\n\nThe result is a theoretical minimum, so leave some margin.',
    code: `hours = (terabytes x 8,000) / (Gbps x utilization x 3,600)

10 TB, 1 Gbps line, 80% used:   about 28 hours
10 TB, 10 Gbps line, 80% used:  about 2.8 hours`,
  },
  // 4b
  { id: 35, domain: 4, tag: 'Compute', title: 'Pick a way to pay by how steady the work is', body: 'Can be interrupted: Spot Instances.\nSteady, may change family, Region or service: Compute Savings Plan.\nSteady, one instance family in one Region: EC2 Instance Savings Plan.\nShort or unpredictable, cannot be interrupted: On-Demand.\nSoftware licensed per socket or core: Dedicated Hosts.\n\nCapacity Reservations guarantee capacity, not a discount. Savings Plans do not apply to Spot.' },
  { id: 36, domain: 4, tag: 'Networking', title: 'Remove the network charge you do not need', body: 'Private subnets to S3 or DynamoDB: gateway endpoint instead of a NAT gateway.\nTwo VPCs: peering instead of a transit gateway.\nIPv6, outbound only: egress-only internet gateway, no charge of its own.\nMany small HTTP services: one shared Application Load Balancer.\n\nException: do not share one zonal NAT gateway across zones if production must survive a zone failure.' },
];

export default items;
