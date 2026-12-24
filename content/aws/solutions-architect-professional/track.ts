import type { Track } from '@site/src/lib/types';

const track: Track = {
  kind: 'certification',
  name: 'AWS Certified Solutions Architect, Professional',
  shortName: 'AWS Architect Pro',
  version: 'SAP-C03',
  verifiedOn: '2026-12-23',
  summary: 'Community study guide for the SAP-C03 exam: multi-account, hybrid, AI-integrated and resilient architectures on AWS.',
  topics: ['cloud', 'architecture'],
  technologies: ['Organizations', 'Transit Gateway', 'Bedrock', 'EventBridge', 'CloudFormation', 'KMS'],
  draft: true,
  accent: '#7a6a9b',

  assessment: {
    questions: 75,
    minutes: 180,
    passPercent: 75,
    passLabel: '750',
    facts: [
      { label: 'Questions', value: '75 (65 scored, 10 unscored)' },
      { label: 'Format', value: 'Multiple choice and multiple response' },
      { label: 'Duration', value: '180 minutes' },
      { label: 'Passing score', value: '750 on a 100 to 1,000 scale' },
      { label: 'Guessing', value: 'No penalty: answer everything' },
      { label: 'Scoring', value: 'Overall result only, no per-domain minimum' },
    ],
  },

  domains: [
    { id: 1, name: 'Architecture Design and Implementation Built for the Cloud', weight: 25, topics: ['Event-driven design', 'AI integration', 'hybrid networking', 'data architecture'], docs: ['domain1/overview', 'domain1/cloud-native', 'domain1/ai-integration', 'domain1/hybrid-networking', 'domain1/data-architecture'] },
    { id: 2, name: 'Security, Compliance, and Governance', weight: 25, topics: ['Federation', 'KMS', 'SCPs and RCPs', 'AI guardrails'], docs: ['domain2/overview', 'domain2/identity', 'domain2/encryption', 'domain2/multi-account', 'domain2/compliance-ai-controls'] },
    { id: 3, name: 'Cost-Optimized Architecture Design', weight: 15, topics: ['Commitments', 'data transfer', 'cost allocation', 'storage tiers'], docs: ['domain3/overview', 'domain3/pricing-visibility', 'domain3/transfer-storage-cost'] },
    { id: 4, name: 'Resilience, Migration, and Business Continuity', weight: 15, topics: ['Migration strategies', 'disaster recovery', 'backup governance', 'chaos testing'], docs: ['domain4/overview', 'domain4/migration', 'domain4/recovery-resilience'] },
    { id: 5, name: 'Operational Excellence and Automation', weight: 20, topics: ['Infrastructure as code', 'pipelines', 'observability', 'automated recovery'], docs: ['domain5/overview', 'domain5/iac-pipelines', 'domain5/observability-automation'] },
  ],

  levels: [
    { id: 'basic', label: 'Basic', tests: 'Recall: what does this service, policy type or feature do?', scenario: false },
    { id: 'intermediate', label: 'Intermediate', tests: 'Choosing between similar features, or spotting what is wrong with a design.', scenario: false },
    { id: 'exam', label: 'Exam ready', tests: 'A complex organization with a constraint that makes one sound design better than another.', scenario: true },
  ],

  audience: {
    intro: 'AWS aims the exam at people with two or more years of experience designing and implementing solutions on AWS. You should be comfortable with:',
    points: [
      'Designing across many accounts, networks and teams rather than one application',
      'Weighing two workable designs against cost, recovery and operational constraints',
      'Placing AI services in an architecture. Training and fine-tuning models are out of scope',
    ],
  },

  plan: {
    title: '10-week study plan',
    phases: [
      { when: 'Weeks 1–3', title: 'Architecture', tasks: 'Event-driven design, AI integration, hybrid networks and data platforms. Connect two VPCs through a transit gateway and trace the routes.' },
      { when: 'Weeks 4–5', title: 'Security and governance', tasks: 'Federation, key policies, SCPs and RCPs. Work out by hand which policy blocks a cross-account request.' },
      { when: 'Week 6', title: 'Cost', tasks: 'Commitments, transfer charges, tagging and chargeback.' },
      { when: 'Week 7', title: 'Resilience and migration', tasks: 'Recovery objectives, replication, migration strategies. Restore a backup in a second account.' },
      { when: 'Week 8', title: 'Operations', tasks: 'Infrastructure as code, cross-account pipelines, observability and automated recovery.' },
      { when: 'Weeks 9–10', title: 'Practice', tasks: 'Full timed runs. After each one, go back to your weakest domain before the next.' },
    ],
  },

  resources: [
    { title: 'SAP-C03 exam guide', url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html', desc: 'Domains, weights and skills' },
    { title: 'SAP-C02 and SAP-C03 compared', url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-comparison.html', desc: 'What changed on November 17, 2026' },
    { title: 'AWS Well-Architected Framework', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html', desc: 'The design principles behind the exam' },
    { title: 'AWS Skill Builder', url: 'https://skillbuilder.aws', desc: 'Official courses and practice questions' },
  ],
  disclaimer: 'Community study resource. Not affiliated with or endorsed by Amazon Web Services.',
};

export default track;
