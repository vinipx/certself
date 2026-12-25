import type { Track } from '@site/src/lib/types';

const track: Track = {
  kind: 'certification',
  name: 'AWS Certified AI Practitioner',
  shortName: 'AWS AI Practitioner',
  version: 'AIF-C01',
  verifiedOn: '2026-12-24',
  summary: 'Community study guide for the AIF-C01 exam: AI and ML basics, generative AI, foundation models, responsible AI, and keeping AI solutions secure on AWS.',
  topics: ['ai', 'cloud'],
  technologies: ['Bedrock', 'Bedrock AgentCore', 'SageMaker AI', 'Kiro', 'Amazon Quick', 'Strands Agents', 'Comprehend', 'Textract', 'Transcribe', 'Lex', 'Nova'],
  draft: true,
  accent: '#a8687c',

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
      { label: 'Validity', value: '3 years' },
    ],
  },

  domains: [
    { id: 1, name: 'Fundamentals of AI and ML', weight: 20, topics: ['AI terms', 'Learning types', 'Inference', 'AWS AI services', 'ML lifecycle', 'Metrics'], docs: ['domain1/overview', 'domain1/choosing-a-solution'] },
    { id: 2, name: 'Fundamentals of GenAI', weight: 24, topics: ['Tokens and embeddings', 'Agentic AI', 'Limits of GenAI', 'AWS GenAI services', 'Cost'], docs: ['domain2/overview', 'domain2/agents-and-services'] },
    { id: 3, name: 'Applications of Foundation Models', weight: 28, topics: ['Choosing a model', 'RAG', 'Prompt engineering', 'Fine-tuning', 'Evaluation'], docs: ['domain3/overview', 'domain3/prompting', 'domain3/customizing-and-evaluating'] },
    { id: 4, name: 'Guidelines for Responsible AI', weight: 14, topics: ['Fairness and bias', 'Datasets', 'Legal risks', 'Transparency'], docs: ['domain4/overview'] },
    { id: 5, name: 'Security, Compliance, and Governance for AI Solutions', weight: 14, topics: ['Shared responsibility', 'Access and encryption', 'Prompt injection', 'Governance'], docs: ['domain5/overview'] },
  ],

  levels: [
    { id: 'basic', label: 'Basic', tests: 'Recall: what does this term or service mean?', scenario: false },
    { id: 'intermediate', label: 'Intermediate', tests: 'Choosing between two or three similar ideas or services.', scenario: false },
    { id: 'exam', label: 'Exam ready', tests: 'A short scenario with a deciding constraint, like the real exam.', scenario: true },
  ],

  audience: {
    intro: 'AWS aims the exam at people who use AI on AWS but don\'t necessarily build it, with up to six months of exposure. You won\'t need to write code or do the math. It helps to be comfortable with:',
    points: [
      'Core AWS services such as EC2, S3 and Lambda',
      'The shared responsibility model and IAM',
      'How AWS services are priced',
    ],
  },

  plan: {
    title: '4-week study plan',
    phases: [
      { when: 'Week 1', title: 'AI and ML basics', tasks: 'Read Domain 1. Learn the types of learning and inference, and match each AWS AI service to its job.' },
      { when: 'Week 2', title: 'Generative AI', tasks: 'Read Domain 2. Learn tokens, embeddings and agents. Try a model in the Amazon Bedrock console and change the temperature.' },
      { when: 'Week 3', title: 'Using foundation models', tasks: 'Read Domain 3, the largest one. Compare prompting, RAG and fine-tuning until you can say when each one fits.' },
      { when: 'Week 4', title: 'Responsibility, security and practice', tasks: 'Read Domains 4 and 5. Take full timed runs and go back to your weakest domain.' },
    ],
  },

  resources: [
    { title: 'AIF-C01 exam guide', url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html', desc: 'Domains, weights and task statements' },
    { title: 'Guide revisions', url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-revisions.html', desc: 'What changed, and when' },
    { title: 'AWS Certified AI Practitioner', url: 'https://aws.amazon.com/certification/certified-ai-practitioner/', desc: 'Format, price, languages and recertification' },
    { title: 'AWS Skill Builder', url: 'https://skillbuilder.aws', desc: 'Official courses, labs and practice questions' },
  ],
  disclaimer: 'Community study resource. Not affiliated with or endorsed by Amazon Web Services.',
};

export default track;
