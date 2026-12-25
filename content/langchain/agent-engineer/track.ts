import type { Track } from '@site/src/lib/types';

const track: Track = {
  kind: 'certification',
  name: 'LangChain Certified Agent Engineer',
  shortName: 'LangChain Agent Engineer',
  version: 'LCAE',
  verifiedOn: '2026-12-24',
  summary: 'Community study guide for the LCAE exam: building agents with LangChain and Deep Agents, then testing, deploying and monitoring them with LangSmith.',
  topics: ['ai', 'development'],
  technologies: ['LangChain', 'LangGraph', 'Deep Agents', 'LangSmith', 'Python'],
  draft: true,
  accent: '#5f8f7b',

  assessment: {
    questions: 40,
    minutes: 120,
    passPercent: 70,
    passLabel: '28/40',
    facts: [
      { label: 'Questions', value: '40, with 10 per domain' },
      { label: 'Format', value: 'Multiple choice, some answered inside LangSmith' },
      { label: 'Duration', value: '120 minutes' },
      { label: 'Passing score', value: '28 of 40' },
      { label: 'Cost', value: 'US$99, including one free resit' },
      { label: 'Resources', value: 'LangSmith, LangChain docs, API reference and Academy only' },
      { label: 'Delivery', value: 'Online with a live proctor, in English' },
      { label: 'Validity', value: '24 months' },
    ],
  },

  domains: [
    { id: 1, name: 'Build', weight: 25, topics: ['create_agent', 'Deep Agents', 'Middleware', 'Context engineering', 'Sandboxes'], docs: ['domain1/overview', 'domain1/context', 'domain1/middleware-and-sandboxes'] },
    { id: 2, name: 'Test', weight: 25, topics: ['Evaluators', 'Experiments', 'Evaluator alignment', 'Datasets'], docs: ['domain2/overview', 'domain2/evaluators', 'domain2/experiments'] },
    { id: 3, name: 'Deploy', weight: 25, topics: ['Deployment terms', 'Regions', 'Secrets', 'Authentication', 'Durability'], docs: ['domain3/overview', 'domain3/deployment-terms', 'domain3/security-and-durability'] },
    { id: 4, name: 'Monitor', weight: 25, topics: ['Traces', 'Threads', 'Cost', 'Online evaluators', 'Insights', 'Alerts'], docs: ['domain4/overview', 'domain4/traces-and-cost', 'domain4/production-signals'] },
  ],

  levels: [
    { id: 'basic', label: 'Basic', tests: 'Recall: what does this term or tool mean?', scenario: false },
    { id: 'intermediate', label: 'Intermediate', tests: 'Choosing between two similar tools or concepts.', scenario: false },
    { id: 'exam', label: 'Exam ready', tests: 'A short scenario with a deciding constraint.', scenario: true },
  ],

  audience: {
    intro: 'The exam follows an agent from first version to production. It helps to be comfortable with:',
    points: [
      'Building a small agent in Python with tools and a system prompt',
      'Finding your way around LangSmith: traces, datasets, experiments and deployments',
      'Looking things up quickly in the LangChain docs, which you may use during the exam',
    ],
  },

  plan: {
    title: '4-week study plan',
    phases: [
      { when: 'Week 1', title: 'Build', tasks: 'Take the free LangChain and Deep Agents foundation courses. Build one small agent with create_agent, then again with create_deep_agent, and compare what you get by default.' },
      { when: 'Week 2', title: 'Test', tasks: 'Take the evaluation course. Create a dataset of 10 examples, run two experiments and compare them. Label some outputs and align a judge with your labels.' },
      { when: 'Week 3', title: 'Deploy', tasks: 'Take the deployment courses. Learn the terms graph, deployment, revision, assistant, thread and run. Practice explaining authentication and authorization in one sentence each.' },
      { when: 'Week 4', title: 'Monitor and practice', tasks: 'Take the monitoring course. Read traces, group them into threads and set up an alert. Then take the official practice exam and full timed runs here.' },
    ],
  },

  resources: [
    { title: 'Certification page', url: 'https://academy.langchain.com/pages/certifications-lcae', desc: 'Format, price, registration and prerequisite courses' },
    { title: 'Official exam guide (PDF)', url: 'https://pub-dffa5f25c09c49488e245c43fcd4d0b5.r2.dev/exam_guide.pdf', desc: 'Domains, focus areas, exam-day rules and retakes' },
    { title: 'Official practice exam', url: 'https://academy.langchain.com/courses/lcae-practice-exam', desc: 'LangChain recommends taking it before the real one' },
    { title: 'Prerequisite courses', url: 'https://academy.langchain.com/bundles/lcae-prerequisite-courses', desc: 'The free courses behind each domain' },
    { title: 'LangChain documentation', url: 'https://docs.langchain.com', desc: 'Allowed during the exam, without its AI helper' },
  ],
  disclaimer: 'Community study resource. Not affiliated with or endorsed by LangChain.',
};

export default track;
