import type { Track } from '@site/src/lib/types';

const track: Track = {
  kind: 'certification',
  name: 'AWS Certified Cloud Practitioner',
  shortName: 'AWS Cloud Practitioner',
  version: 'CLF-C02',
  verifiedOn: '2026-12-24',
  summary: 'Community study guide for the CLF-C02 exam: cloud concepts, the shared responsibility model, core AWS services, and the economics of the cloud.',
  topics: ['cloud', 'security'],
  technologies: ['EC2', 'S3', 'RDS', 'DynamoDB', 'Lambda', 'IAM', 'VPC', 'CloudFront', 'CloudWatch', 'Elastic Beanstalk', 'Lightsail', 'Redshift'],
  draft: true,
  accent: '#5a7fa8',

  assessment: {
    questions: 65,
    minutes: 90,
    passPercent: 70,
    passLabel: '700',
    facts: [
      { label: 'Questions', value: '65 (50 scored, 15 unscored)' },
      { label: 'Format', value: 'Multiple choice and multiple response' },
      { label: 'Duration', value: '90 minutes' },
      { label: 'Passing score', value: '700 on a 100 to 1,000 scale' },
      { label: 'Cost', value: 'US$100' },
      { label: 'Guessing', value: 'No penalty: answer everything' },
      { label: 'Scoring', value: 'Overall result only, no per-domain minimum' },
    ],
  },

  domains: [
    { id: 1, name: 'Cloud Concepts', weight: 24, topics: ['Cloud value', 'Well-Architected', 'Migration', 'Cloud economics'], docs: ['domain1/overview', 'domain1/well-architected'] },
    { id: 2, name: 'Security and Compliance', weight: 30, topics: ['Shared responsibility', 'Compliance', 'IAM', 'Security services'], docs: ['domain2/overview', 'domain2/shared-responsibility'] },
    { id: 3, name: 'Cloud Technology and Services', weight: 34, topics: ['Compute', 'Storage', 'Databases', 'Networking', 'AI and ML'], docs: ['domain3/overview', 'domain3/compute', 'domain3/storage-databases', 'domain3/networking'] },
    { id: 4, name: 'Billing, Pricing, and Support', weight: 12, topics: ['Pricing models', 'Cost tools', 'Support plans'], docs: ['domain4/overview', 'domain4/pricing-and-support'] },
  ],

  levels: [
    { id: 'basic', label: 'Basic', tests: 'Recall: what does this term or service mean?', scenario: false },
    { id: 'intermediate', label: 'Intermediate', tests: 'Choosing between two or three similar services or concepts.', scenario: false },
    { id: 'exam', label: 'Exam ready', tests: 'A short scenario with a deciding constraint, like the real exam.', scenario: true },
  ],

  audience: {
    intro: 'AWS aims the exam at people new to the cloud, with up to six months of exposure. No prior IT experience is required. You should be comfortable with:',
    points: [
      'Explaining the value of the AWS Cloud and the shared responsibility model',
      'Naming core services and what each one is for',
      'Describing how AWS pricing works and what the Well-Architected Framework covers',
    ],
  },

  plan: {
    title: '4-week study plan',
    phases: [
      { when: 'Week 1', title: 'Cloud concepts', tasks: 'Read the Cloud Concepts domain. Learn the six Well-Architected pillars and the benefits of migrating. Create a free AWS account and click around the console.' },
      { when: 'Week 2', title: 'Security and compliance', tasks: 'Read the Security and Compliance domain. Learn the shared responsibility model, IAM users and roles, MFA, and which security service does what.' },
      { when: 'Week 3', title: 'Core services', tasks: 'Read the Cloud Technology and Services domain. Compare compute, storage, database and network services. Launch an EC2 instance and an S3 bucket if you can.' },
      { when: 'Week 4', title: 'Billing and practice', tasks: 'Read the Billing domain. Learn pricing models, cost tools and support plans. Take full timed runs and revisit your weakest domain.' },
    ],
  },

  resources: [
    { title: 'CLF-C02 exam guide', url: 'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html', desc: 'Domains, weights and task statements' },
    { title: 'AWS Certified Cloud Practitioner', url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/', desc: 'Format, price, languages and recertification' },
    { title: 'AWS Skill Builder', url: 'https://skillbuilder.aws', desc: 'Official courses, labs and practice questions' },
  ],
  extraDocs: ['services'],
  disclaimer: 'Community study resource. Not affiliated with or endorsed by Amazon Web Services.',
};

export default track;