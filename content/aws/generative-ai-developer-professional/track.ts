import type { Track } from '@site/src/lib/types';

const track: Track = {
  kind: 'certification',
  name: 'AWS Certified Generative AI Developer, Professional',
  shortName: 'AWS GenAI Developer Pro',
  version: 'AIP-C01',
  verifiedOn: '2026-12-24',
  summary: 'Community study guide for the AIP-C01 exam: retrieval, agents, integration, safety, cost and evaluation of generative AI applications on AWS.',
  topics: ['ai', 'cloud', 'development'],
  technologies: ['Bedrock', 'AgentCore', 'Knowledge Bases', 'Guardrails', 'SageMaker AI', 'OpenSearch', 'Step Functions', 'MCP'],
  draft: true,
  accent: '#b08a4a',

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
      { label: 'Cost', value: 'US$300' },
      { label: 'Guessing', value: 'No penalty: answer everything' },
      { label: 'Scoring', value: 'Overall result only, no per-domain minimum' },
    ],
  },

  domains: [
    { id: 1, name: 'Foundation Model Integration, Data Management, and Compliance', weight: 31, topics: ['Model selection', 'data pipelines', 'vector stores', 'retrieval', 'prompt management'], docs: ['domain1/overview', 'domain1/models', 'domain1/data-vectors', 'domain1/retrieval', 'domain1/prompts'] },
    { id: 2, name: 'Implementation and Integration', weight: 26, topics: ['Agents and tools', 'model deployment', 'event-driven design', 'streaming', 'routing'], docs: ['domain2/overview', 'domain2/agents', 'domain2/deployment', 'domain2/integration'] },
    { id: 3, name: 'AI Safety, Security, and Governance', weight: 20, topics: ['Guardrails', 'prompt attacks', 'privacy', 'audit trails'], docs: ['domain3/overview', 'domain3/safety', 'domain3/security-governance'] },
    { id: 4, name: 'Operational Efficiency and Optimization for GenAI Applications', weight: 12, topics: ['Token cost', 'caching', 'latency', 'monitoring'], docs: ['domain4/overview', 'domain4/cost-performance', 'domain4/monitoring'] },
    { id: 5, name: 'Testing, Validation, and Troubleshooting', weight: 11, topics: ['Evaluation', 'regression tests', 'safe releases', 'diagnosis'], docs: ['domain5/overview', 'domain5/evaluation', 'domain5/troubleshooting'] },
  ],

  levels: [
    { id: 'basic', label: 'Basic', tests: 'Recall: what does this feature or metric do?', scenario: false },
    { id: 'intermediate', label: 'Intermediate', tests: 'Choosing between similar features, or explaining how they differ.', scenario: false },
    { id: 'exam', label: 'Exam ready', tests: 'An application with a constraint that makes one sound design better than another.', scenario: true },
  ],

  audience: {
    intro: 'AWS aims the exam at people with two or more years of building production applications, and one year of hands-on work with generative AI. You should be comfortable with:',
    points: [
      'AWS compute, storage, networking, identity and monitoring',
      'Calling models from code, and building retrieval and agents around them',
      'Deploying with infrastructure as code. Training models and advanced machine learning are out of scope',
    ],
  },

  plan: {
    title: '8-week study plan',
    phases: [
      { when: 'Weeks 1–2', title: 'Models, data and retrieval', tasks: 'Build a small knowledge base. Try two chunking strategies on the same documents and compare what comes back.' },
      { when: 'Weeks 3–4', title: 'Agents and integration', tasks: 'Give an agent one tool, a step limit and memory. Stream its answer to a web page.' },
      { when: 'Week 5', title: 'Safety and security', tasks: 'Add a guardrail, try to get around it, and turn on invocation logging. Write a policy that requires the guardrail.' },
      { when: 'Week 6', title: 'Cost and monitoring', tasks: 'Add prompt caching. Read the token and latency metrics before and after.' },
      { when: 'Week 7', title: 'Evaluation', tasks: 'Write 30 test questions with expected answers, and run them against two versions of a prompt.' },
      { when: 'Week 8', title: 'Practice', tasks: 'Full timed runs. After each one, go back to your weakest domain before the next.' },
    ],
  },

  resources: [
    { title: 'AIP-C01 exam guide', url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html', desc: 'Domains, weights and skills' },
    { title: 'Certification page', url: 'https://aws.amazon.com/certification/certified-generative-ai-developer-professional/', desc: 'Price, languages and booking' },
    { title: 'Amazon Bedrock User Guide', url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html', desc: 'The service behind most of the exam' },
    { title: 'Generative AI Lens', url: 'https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html', desc: 'Well-Architected advice for generative AI' },
    { title: 'AWS Skill Builder', url: 'https://skillbuilder.aws', desc: 'Official courses and practice questions' },
  ],
  disclaimer: 'Community study resource. Not affiliated with or endorsed by Amazon Web Services.',
};

export default track;
