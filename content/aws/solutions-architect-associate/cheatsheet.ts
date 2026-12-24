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
];

export default items;
