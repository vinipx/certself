import type { Flashcard } from '@site/src/lib/types';

const items: Flashcard[] = [
  { id: 1, domain: 1, front: 'Security group or network ACL: which one is stateless?', back: 'The network ACL.\n\n• Network ACL: subnet level, allow and deny rules, return traffic needs its own rule\n• Security group: stateful, replies are allowed automatically' },
  { id: 2, domain: 1, front: 'How should an app on EC2 get permission to call AWS services?', back: 'An IAM role attached to the instance.\n\nIt supplies temporary credentials that refresh by themselves. Never store access keys on the instance.' },
  { id: 3, domain: 2, front: 'RDS Multi-AZ DB instance vs. read replica: what is each for?', back: 'Multi-AZ DB instance: failover. The standby serves no reads.\nRead replica: scaling reads.\n\nA Multi-AZ DB cluster does both, with two readable standbys.' },
  { id: 4, domain: 2, front: 'What wording points to Amazon SQS?', back: 'Decouple, buffer, absorb spikes, or "can be processed later".\n\nPair it with scaling on queue depth.' },
  { id: 5, domain: 3, front: 'Same content, viewers worldwide, slow for some. What do you reach for first?', back: 'Amazon CloudFront.\n\nIt caches content close to viewers. Copying data to more Regions is more work to run.' },
  { id: 6, domain: 3, front: 'When is a read replica the wrong answer?', back: 'When the problem is writes, or when reads must always be up to date.\n\nReplication is asynchronous, so replicas can lag.' },
  { id: 7, domain: 4, front: 'When do Spot Instances fit?', back: 'When the work is flexible and can be interrupted, such as batch jobs or data analysis.\n\nYou get a two-minute warning. Not for a single critical server.' },
  { id: 8, domain: 4, front: 'Which services have gateway VPC endpoints, and what do they cost?', back: 'Amazon S3 and DynamoDB only, with no additional charge.\n\nThey keep that traffic off your NAT gateway.' },
  // 1c
  { id: 21, domain: 1, front: 'Which service finds personal data inside S3 objects?', back: 'Amazon Macie.\n\nIt reads object contents and reports what it finds. AWS Config checks how resources are set up, not what is in them.' },
  { id: 22, domain: 1, front: 'In which Region must an ACM certificate for CloudFront be?', back: 'us-east-1.\n\nA load balancer needs a certificate in its own Region. Certificates cannot be copied between Regions, so request one in each.' },
  { id: 23, domain: 1, front: 'Does ACM renew a certificate that you imported?', back: 'No. You must get a new one and import it again.\n\nFor hands-free renewal, request a public certificate from ACM and validate it by DNS.' },
  { id: 24, domain: 1, front: 'What happens to old data when a KMS key rotates?', back: 'Nothing. It stays as it is and can still be decrypted.\n\nKMS keeps the old key material and the key ID does not change, so applications need no update.' },
  { id: 25, domain: 1, front: 'In a versioned S3 bucket, how does a Lifecycle rule really remove old data?', back: 'It must expire noncurrent versions as well as current ones.\n\nExpiring only the current version adds a delete marker and leaves the earlier versions in place.' },
  // 2a
  { id: 27, domain: 2, front: 'A healthy SQS worker is still busy when a second worker gets the same message. Why?', back: 'The visibility timeout ended before the job did.\n\nRaise it above the longest job, or have the worker extend it. A FIFO queue does not fix a timeout that is too short.' },
  { id: 28, domain: 2, front: 'What does a dead-letter queue do?', back: 'It collects messages that keep failing.\n\nSQS moves a message there after it has been received a set number of times without being deleted. You can examine it, then move it back to the main queue.' },
  { id: 29, domain: 2, front: 'Lambda: which concurrency setting reduces cold starts?', back: 'Provisioned concurrency.\n\n• Provisioned: environments are ready before requests arrive, and you pay for them\n• Reserved: guarantees and caps capacity at no charge, but warms nothing' },
  { id: 30, domain: 2, front: 'Step Functions: Standard or Express for a process that waits days for approval?', back: 'Standard.\n\n• Standard: up to one year, can wait for a callback\n• Express: up to five minutes, high volume, no callback\n\nThe type cannot be changed after creation.' },
  { id: 31, domain: 2, front: 'What wording points to Amazon MQ instead of SQS or SNS?', back: 'An existing application uses AMQP, MQTT or STOMP, and its messaging code must stay as it is.\n\nAmazon MQ runs ActiveMQ and RabbitMQ brokers. SQS and SNS would need code changes.' },
  // 3b
  { id: 51, domain: 3, front: 'Lazy loading or write-through: what is the weak spot of each?', back: 'Lazy loading can serve stale data. Write-through leaves a new node empty.\n\nCombine them to cover both. A TTL (expiry time) only limits how old a cached value can get.' },
  { id: 52, domain: 3, front: 'DAX or ElastiCache in front of DynamoDB: which needs fewer code changes?', back: 'DAX, because it is API-compatible with DynamoDB.\n\nIt gives microsecond reads of repeated items if eventual consistency is acceptable. With ElastiCache, you write the cache logic yourself.' },
  { id: 53, domain: 3, front: 'What is the most one DynamoDB partition can handle per second?', back: '3,000 read units and 1,000 write units.\n\nOn-demand mode and adaptive capacity don\'t raise this. Spread the traffic over more partition key values.' },
  { id: 54, domain: 3, front: 'Which Aurora endpoint should read-only traffic use?', back: 'The reader endpoint.\n\n• Reader: spreads connections over the replicas, including ones added later\n• Cluster: always the writer\n• Custom: a group of instances you choose' },
  { id: 55, domain: 3, front: 'Moving from Oracle to Aurora PostgreSQL: which DMS feature does what?', back: 'DMS Schema Conversion converts the schema and stored code. A DMS task moves the data.\n\nIf the source stays in use, choose full load plus ongoing replication (change data capture).' },
  // 4a
  { id: 63, domain: 4, front: 'With S3 Requester Pays, what does the bucket owner still pay for?', back: 'Storage.\n\nRequesters pay for their requests and downloads. They must sign their requests, because anonymous access is not allowed.' },
  { id: 64, domain: 4, front: 'EBS st1 or sc1: which one for large log files read in sequence every day?', back: 'st1, Throughput Optimized HDD.\n\nsc1 (Cold HDD) costs less but is for data read less often. Neither can be a boot volume.' },
  { id: 65, domain: 4, front: 'Which DynamoDB capacity mode costs less for steady, predictable traffic?', back: 'Provisioned, with auto scaling.\n\nOn-demand suits spiky or unknown traffic, and tables that drop close to zero.' },
  { id: 66, domain: 4, front: 'What is the longest retention for automated RDS backups?', back: '35 days.\n\nTo keep data for years and only query it, export snapshots to S3 as Parquet and use Athena.' },
  { id: 67, domain: 4, front: 'Resources are tagged by project, but Cost Explorer can\'t group by that tag. What is missing?', back: 'The tag key has not been activated as a cost allocation tag.\n\nIn an organization, only the management account can activate it.' },
];

export default items;
