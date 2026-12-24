import type { Track } from '@site/src/lib/types';

const track: Track = {
  kind: 'certification',
  name: '__NAME__',
  shortName: '__SHORT__',
  version: 'TODO: exam code or edition',
  verifiedOn: '__DATE__',
  summary: 'TODO: one or two sentences on what this prepares you for.',
  // Ids from content/topics.ts.
  topics: ['development'],
  technologies: ['TODO: products people search for'],
  draft: true,
  accent: { base: '#5b6fb5', dark: '#465897' },

  assessment: {
    questions: 60,
    minutes: 90,
    passPercent: 70,
    passLabel: '70%',
    facts: [
      { label: 'Questions', value: 'TODO' },
      { label: 'Format', value: 'TODO: e.g. multiple choice and multiple response' },
      { label: 'Duration', value: 'TODO' },
      { label: 'Passing score', value: 'TODO' },
    ],
  },

  // Any number of domains. Weights must add up to 100.
  domains: [
    { id: 1, name: 'First domain', weight: 60, topics: ['TODO: topic'], docs: ['domain1/overview'] },
    { id: 2, name: 'Second domain', weight: 40, topics: ['TODO: topic'], docs: ['domain2/overview'] },
  ],

  levels: [
    { id: 'basic', label: 'Basic', tests: 'Recall of a single concept: what does X mean?', scenario: false },
    { id: 'intermediate', label: 'Intermediate', tests: 'Applied understanding: what is wrong with this approach?', scenario: false },
    { id: 'advanced', label: 'Advanced', tests: 'Trade-offs across several concepts.', scenario: false },
    { id: 'exam', label: 'Exam ready', tests: 'A full scenario with business context, like the real assessment.', scenario: true },
  ],

  // Optional sections. Delete the ones you don't need.
  audience: { intro: 'TODO: who should take this.', points: ['TODO: expected experience'] },
  plan: { title: 'Study plan', phases: [{ when: 'Week 1', title: 'TODO', tasks: 'TODO: what to read, build and practice.' }] },

  resources: [{ title: 'TODO: official guide', url: 'https://example.com', desc: 'TODO' }],
  disclaimer: 'Community study resource. Not affiliated with or endorsed by the certification provider.',
};

export default track;
