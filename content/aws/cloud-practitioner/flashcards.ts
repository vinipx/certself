import type { Flashcard } from '@site/src/lib/types';

const items: Flashcard[] = [
  // Domain 1: Cloud Concepts
  { id: 1, domain: 1, front: 'What are the six pillars of the AWS Well-Architected Framework?', back: 'Operational excellence, security, reliability, performance efficiency, cost optimization, and sustainability.' },
  { id: 2, domain: 1, front: 'What does "elasticity" mean in the cloud?', back: 'Matching capacity to demand automatically, so you scale up when load rises and down when it falls, and pay only for what you use.' },
  { id: 3, domain: 1, front: 'What is the "Rehost" migration strategy?', back: 'Moving an application to the cloud with no changes, also called lift and shift.' },
  { id: 4, domain: 1, front: 'Why is cloud spend compared as total cost of ownership rather than a sticker price?', back: 'On-premises carries hidden costs like power, cooling, space and staff. Total cost of ownership compares all of it, not just the visible price.' },
  // Domain 2: Security and Compliance
  { id: 5, domain: 2, front: 'In the shared responsibility model, what is AWS responsible for?', back: 'Security of the cloud: the facilities, hardware, software, networking and regions that run AWS.' },
  { id: 6, domain: 2, front: 'In the shared responsibility model, what are you responsible for?', back: 'Security in the cloud: your data, IAM users and permissions, operating system, and network and firewall settings.' },
  { id: 7, domain: 2, front: 'What is an IAM role, and how is it different from an IAM user?', back: 'A role is assumed temporarily and gives permissions without long-lived credentials. A user is a persistent identity with its own credentials.' },
  { id: 8, domain: 2, front: 'Which service would you use to find malicious activity in your account?', back: 'Amazon GuardDuty, the threat detection service.' },
  // Domain 3: Cloud Technology and Services
  { id: 9, domain: 3, front: 'Which service runs your code without you provisioning or managing servers?', back: 'AWS Lambda, which runs code on demand and bills only for the time it runs.' },
  { id: 10, domain: 3, front: 'What is the difference between Amazon EBS and Amazon EFS?', back: 'EBS is block storage attached to a single instance. EFS is a file storage service that many instances can mount at once.' },
  { id: 11, domain: 3, front: 'Which service is a managed relational database that spares you from managing servers?', back: 'Amazon RDS (or Amazon Aurora, which is part of RDS and compatible with MySQL and PostgreSQL).' },
  { id: 12, domain: 3, front: 'What does Amazon CloudFront do?', back: 'It is a content delivery network that caches content at edge locations so users get it with low latency.' },
  // Domain 4: Billing, Pricing, and Support
  { id: 13, domain: 4, front: 'Which compute purchasing option gives the biggest discount but can be interrupted?', back: 'Spot Instances, which use spare capacity and can be reclaimed with little warning.' },
  { id: 14, domain: 4, front: 'Which tool sets a budget and alerts you when spend approaches or exceeds it?', back: 'AWS Budgets.' },
  { id: 15, domain: 4, front: 'Which tool shows a chart of past spend and forecasts future spend?', back: 'AWS Cost Explorer.' },
  { id: 16, domain: 4, front: 'Which is the lowest-cost support plan with a designated Technical Account Manager?', back: 'AWS Enterprise Support. Business Support+ does not include one.' },
];

export default items;