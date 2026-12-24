import type { AntiPattern } from '@site/src/lib/types';

const items: AntiPattern[] = [
  { id: 1, domain: 1, title: 'Storing access keys on an instance', why: 'Keys in files, images or user data are long-lived. Anyone who can read the instance can copy them and use them elsewhere until somebody rotates them.', correct: 'Attach an IAM role. The credentials are temporary and refresh automatically.', examTip: 'Options that encrypt, rotate or hide a key sound responsible, but they lose to the option with a role.' },
  { id: 2, domain: 2, title: 'Reading from a Multi-AZ standby', why: 'In a Multi-AZ DB instance deployment, the single standby only takes over during a failover. Reports pointed at it have nothing to connect to.', correct: 'Use a read replica, or a Multi-AZ DB cluster, whose two standbys are readable.', examTip: 'Look for "instance" or "cluster" after "Multi-AZ". That one word changes the answer.' },
  { id: 3, domain: 3, title: 'Using a bigger server to fix distance', why: 'Viewers far away are slowed by the network path. A larger instance or volume answers just as far from them.', correct: 'Cache content near viewers with CloudFront.', examTip: 'When users are global and content is the same for everyone, rule out options that only add capacity in one Region.' },
  { id: 4, domain: 4, title: 'Sending S3 traffic through a NAT gateway', why: 'NAT gateways charge for every gigabyte they process, so heavy S3 traffic from private subnets becomes a large and avoidable cost.', correct: 'Add a gateway VPC endpoint for S3. It has no additional charge.', examTip: '"Private subnet", "S3" and "reduce cost" together point to a gateway endpoint.' },
];

export default items;
