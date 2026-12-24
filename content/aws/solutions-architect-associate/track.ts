import type { Track } from '@site/src/lib/types';

const track: Track = {
  kind: 'certification',
  name: 'AWS Certified Solutions Architect, Associate',
  shortName: 'AWS Solutions Architect',
  version: 'SAA-C03',
  verifiedOn: '2026-12-23',
  summary: 'Community study guide for the SAA-C03 exam: choosing secure, resilient, fast and cost-effective designs on AWS.',
  topics: ['cloud', 'architecture'],
  technologies: ['IAM', 'VPC', 'S3', 'EC2', 'RDS', 'CloudFront'],
  accent: '#4f959c',

  assessment: {
    questions: 65,
    minutes: 130,
    passPercent: 72,
    passLabel: '720',
    facts: [
      { label: 'Questions', value: '65 (50 scored, 15 unscored)' },
      { label: 'Format', value: 'Multiple choice and multiple response' },
      { label: 'Duration', value: '130 minutes' },
      { label: 'Passing score', value: '720 on a 100 to 1,000 scale' },
      { label: 'Guessing', value: 'No penalty: answer everything' },
      { label: 'Scoring', value: 'Overall result only, no per-domain minimum' },
    ],
  },

  domains: [
    { id: 1, name: 'Design Secure Architectures', weight: 30, topics: ['IAM roles', 'VPC security', 'encryption', 'KMS'], docs: ['domain1/overview', 'domain1/iam-access', 'domain1/workload-security', 'domain1/data-protection'] },
    { id: 2, name: 'Design Resilient Architectures', weight: 26, topics: ['Decoupling', 'Multi-AZ', 'Auto Scaling', 'failover'], docs: ['domain2/overview', 'domain2/decoupling', 'domain2/high-availability', 'domain2/disaster-recovery'] },
    { id: 3, name: 'Design High-Performing Architectures', weight: 24, topics: ['Caching', 'read replicas', 'storage choice', 'data ingestion'], docs: ['domain3/overview', 'domain3/storage-compute', 'domain3/databases', 'domain3/network-ingestion'] },
    { id: 4, name: 'Design Cost-Optimized Architectures', weight: 20, topics: ['S3 storage classes', 'Spot', 'gateway endpoints', 'right-sizing'], docs: ['domain4/overview', 'domain4/storage-database-cost', 'domain4/compute-network-cost'] },
  ],

  levels: [
    { id: 'basic', label: 'Basic', tests: 'Recall: what does this service or setting do?', scenario: false },
    { id: 'intermediate', label: 'Intermediate', tests: 'Choosing between two or three similar services.', scenario: false },
    { id: 'exam', label: 'Exam ready', tests: 'A business scenario with a deciding constraint, such as least cost or least operational effort.', scenario: true },
  ],

  audience: {
    intro: 'AWS aims the exam at people with at least a year of hands-on experience designing solutions on AWS. You should be comfortable with:',
    points: [
      'Matching compute, storage, database and network services to a set of requirements',
      'Explaining a design against the AWS Well-Architected Framework',
      'Spotting the word in a question that decides it: cheapest, fastest, most available, least effort',
    ],
  },

  plan: {
    title: '8-week study plan',
    phases: [
      { when: 'Weeks 1–2', title: 'Security', tasks: 'IAM, VPC layers, encryption. Build a VPC with public and private subnets and reach S3 from an instance using a role.' },
      { when: 'Weeks 3–4', title: 'Resilience', tasks: 'Queues, load balancing, Auto Scaling, Multi-AZ. Force a database failover and watch what the application sees.' },
      { when: 'Week 5', title: 'Performance', tasks: 'Caching, read replicas, storage types, streaming ingestion.' },
      { when: 'Week 6', title: 'Cost', tasks: 'Storage classes, purchase options, data-transfer charges.' },
      { when: 'Weeks 7–8', title: 'Practice', tasks: 'Full timed runs. After each one, go back to your weakest domain before the next.' },
    ],
  },

  extraDocs: ['services'],

  resources: [
    { title: 'SAA-C03 exam guide', url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html', desc: 'Domains, weights and task statements' },
    { title: 'AWS Well-Architected Framework', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html', desc: 'The design principles behind the exam' },
    { title: 'AWS Skill Builder', url: 'https://skillbuilder.aws', desc: 'Official courses and practice questions' },
  ],
  disclaimer: 'Community study resource. Not affiliated with or endorsed by Amazon Web Services.',
};

export default track;
