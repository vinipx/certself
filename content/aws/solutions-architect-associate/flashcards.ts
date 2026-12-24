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
];

export default items;
