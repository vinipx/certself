import type { CheatsheetItem } from '@site/src/lib/types';

const items: CheatsheetItem[] = [
  // Domain 1
  { id: 1, domain: 1, tag: 'Concepts', title: 'Six Well-Architected pillars', body: 'Operational excellence, security, reliability, performance efficiency, cost optimization, sustainability. Each is a lens for reviewing a workload.' },
  { id: 2, domain: 1, tag: 'Migration', title: 'The seven Rs of migration', body: 'Rehost (lift and shift), Replatform (some optimization), Refactor or re-architect, Repurchase (different product), Relocate (bulk move without changes), Retain (keep as is), Retire (turn off).' },
  // Domain 2
  { id: 3, domain: 2, tag: 'Security', title: 'Shared responsibility split', body: 'AWS secures the cloud (facilities, hardware, networking). You secure what is in the cloud (data, IAM, OS, settings). The split shifts as you use more managed services.' },
  { id: 4, domain: 2, tag: 'Security', title: 'Which security service does what', body: 'GuardDuty detects threats. Inspector scans for vulnerabilities. WAF filters web traffic. Shield blocks DDoS. KMS manages keys. Macie finds sensitive data. Security Hub gives one view. Artifact holds compliance reports.' },
  // Domain 3
  { id: 5, domain: 3, tag: 'Compute', title: 'Pick the compute service', body: 'EC2 is a server you manage. Lambda runs code with no servers. Elastic Beanstalk deploys your app for you. Lightsail is a simple fixed-price server. Outposts runs AWS on premises.' },
  { id: 6, domain: 3, tag: 'Storage', title: 'Pick the storage or database', body: 'S3 stores files as objects. EBS is a disk for one instance. EFS is shared files for many. RDS and Aurora are relational databases. DynamoDB is key-value at scale. Redshift is a data warehouse.' },
  // Domain 4
  { id: 7, domain: 4, tag: 'Pricing', title: 'Compute purchasing options', body: 'On-Demand is pay-as-you-go. Savings Plans and Reserved Instances are discounted commitments. Spot is cheapest but interruptible. Dedicated Hosts are isolated hardware.' },
  { id: 8, domain: 4, tag: 'Cost', title: 'Which cost tool answers what', body: 'Cost Explorer charts and forecasts spend. Budgets sets limits and alerts. Cost and Usage Reports give line-by-line detail.' },
];

export default items;