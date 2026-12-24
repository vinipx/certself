import type { Question } from '@site/src/lib/types';

const items: Question[] = [
  // Domain 1: secure
  {
    id: 1, domain: 1, level: 'basic',
    text: 'Which statement about network ACLs and security groups is correct?',
    options: [
      'Both are stateful, so return traffic is always allowed',
      'Network ACLs are stateful and security groups are stateless',
      'Network ACLs are stateless and work at subnet level',
      'Security groups are stateless and work at subnet level',
    ],
    correct: 2,
    explanation: 'A network ACL filters traffic at the subnet boundary and does not remember connections, so return traffic needs its own rule. Security groups are stateful: a reply to allowed traffic is let through automatically.',
    refs: [{ label: 'Network ACLs', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html' }],
  },
  {
    id: 2, domain: 1, level: 'exam',
    scenario: 'An application on a fleet of EC2 instances reads invoices from Amazon S3. An audit found long-lived access keys in a configuration file on every instance.',
    text: 'Which change removes the risk with the least ongoing effort?',
    options: [
      'Encrypt the configuration file and decrypt it when the instance boots',
      'Attach an IAM role with read access to the bucket to the instances',
      'Rotate the access keys every 30 days with a scheduled script',
      'Move the access keys into instance user data',
    ],
    correct: 1,
    explanation: 'A role gives the instances temporary credentials that AWS refreshes for you, so there is no long-lived secret left to leak or rotate.',
    wrongExplanations: [
      'The long-lived key still exists and is exposed once it is decrypted.',
      'Rotation shortens the exposure but keeps the secret, and adds a script to maintain.',
      'User data can be read from the instance, so the key is still exposed.',
    ],
    refs: [{ label: 'IAM roles for applications on EC2', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html' }],
  },
  // Domain 2: resilient
  {
    id: 3, domain: 2, level: 'intermediate',
    text: 'You use a Multi-AZ DB instance deployment in Amazon RDS, with one standby. What can the standby do?',
    options: [
      'Take over during a failover, but not serve reads',
      'Serve reads, but not take over during a failover',
      'Serve reads and take over during a failover',
      'Accept writes in a second Region',
    ],
    correct: 0,
    explanation: 'With a single standby, the copy exists for failover only. A Multi-AZ DB cluster is a different option with two standbys that can also serve reads. The wording of the question tells you which one is meant.',
    refs: [{ label: 'Multi-AZ deployments in Amazon RDS', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html' }],
  },
  {
    id: 4, domain: 2, level: 'exam',
    scenario: 'A shop\'s web tier calls an order-processing service directly. During sales, the processing service falls over and orders are lost. Orders can be processed a few minutes late.',
    text: 'Which changes stop orders being lost and let processing keep up?',
    options: [
      'Put an Amazon SQS queue between the web tier and the processing service',
      'Double the size of the web tier instances',
      'Scale the processing service on queue depth with an Auto Scaling group',
      'Put Amazon CloudFront in front of the processing service',
      'Increase the timeout on calls from the web tier',
    ],
    correct: [0, 2],
    explanation: 'The queue holds orders safely while processing catches up, and scaling on the backlog adds capacity when it is needed. "A few minutes late is fine" is the clue that the work can be asynchronous.',
    wrongExplanations: [
      'The web tier is not the bottleneck.',
      'CloudFront caches and delivers content. It does not buffer orders.',
      'Longer timeouts tie up the web tier and still lose orders when the service is down.',
    ],
    refs: [
      { label: 'What is Amazon SQS?', url: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html' },
      { label: 'Scaling based on Amazon SQS', url: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html' },
    ],
  },
  // Domain 3: high-performing
  {
    id: 5, domain: 3, level: 'intermediate',
    text: 'Reporting queries are slowing down a busy RDS for MySQL database. Reports can be slightly out of date. What helps most?',
    options: [
      'Turn on a Multi-AZ DB instance deployment and report from the standby',
      'Take more frequent snapshots',
      'Move the database to a public subnet',
      'Send the reports to a read replica',
    ],
    correct: 3,
    explanation: 'A read replica takes read traffic off the primary. Replication is asynchronous, which fits "slightly out of date". A single Multi-AZ standby does not serve reads.',
    refs: [{ label: 'Working with DB instance read replicas', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html' }],
  },
  {
    id: 6, domain: 3, level: 'exam',
    scenario: 'A media company serves the same images and videos from an S3 bucket in one Region to viewers around the world. Viewers far from that Region report slow loading.',
    text: 'Which solution improves loading times with the least operational effort?',
    options: [
      'Put an Amazon CloudFront distribution in front of the bucket',
      'Copy the bucket to every Region and write routing logic in the app',
      'Run a fleet of EC2 cache servers in several Regions',
      'Move the files to larger EBS volumes',
    ],
    correct: 0,
    explanation: 'CloudFront caches content at edge locations near viewers and is fully managed. The other multi-Region options could work, but you would have to build and run them.',
    wrongExplanations: [
      'Faster for viewers, but you own replication and routing.',
      'Faster for viewers, but you own a global server fleet.',
      'Volume size does nothing about distance to the viewer.',
    ],
    refs: [{ label: 'What is Amazon CloudFront?', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html' }],
  },
  // Domain 4: cost-optimized
  {
    id: 7, domain: 4, level: 'intermediate',
    text: 'Objects in a bucket have unpredictable access patterns, and must always be available within milliseconds. Which S3 storage class fits best?',
    options: ['S3 Glacier Deep Archive', 'S3 One Zone-IA', 'S3 Intelligent-Tiering', 'S3 Glacier Flexible Retrieval'],
    correct: 2,
    explanation: 'Intelligent-Tiering is built for unknown or changing access. It moves objects between tiers for you with no retrieval fees, and its automatic tiers all give millisecond access.',
    refs: [{ label: 'S3 storage classes', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html' }],
  },
  {
    id: 8, domain: 4, level: 'exam',
    scenario: 'Instances in private subnets upload terabytes of logs a day to S3 in the same Region. The traffic goes through a NAT gateway, and its data-processing charges now dominate the bill.',
    text: 'What cuts the cost most without exposing the instances?',
    options: [
      'Move the instances to public subnets with Elastic IP addresses',
      'Add a gateway VPC endpoint for S3 and route S3 traffic through it',
      'Replace the NAT gateway with one NAT gateway per instance',
      'Send the logs to a bucket in a different Region',
    ],
    correct: 1,
    explanation: 'A gateway endpoint gives private access to S3 with no NAT device and no additional charge for the endpoint, so the log traffic stops passing through the NAT gateway.',
    wrongExplanations: [
      'This exposes the instances, which the question rules out.',
      'More NAT gateways add hourly charges and still process the same data.',
      'Cross-Region transfer adds cost.',
    ],
    refs: [{ label: 'Gateway endpoints', url: 'https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html' }],
  },
];

export default items;
