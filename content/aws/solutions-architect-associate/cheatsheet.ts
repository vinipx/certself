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
];

export default items;
