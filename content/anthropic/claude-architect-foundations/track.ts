import type { Track } from '@site/src/lib/types';

const track: Track = {
  kind: 'certification',
  name: 'Claude Certified Architect, Foundations',
  shortName: 'Claude Architect',
  // Checked against exam guide v1.2, effective December 2026.
  version: 'CCAR-F',
  verifiedOn: '2026-12-24',
  summary: 'Community study guide for the Claude Certified Architect Foundations exam, with scenario-based practice and links to official documentation.',
  topics: ['ai', 'architecture'],
  technologies: ['Claude', 'Agent SDK', 'MCP', 'Claude Code', 'Prompt engineering'],
  accent: '#c97b62',

  assessment: {
    questions: 60,
    minutes: 120,
    passPercent: 72,
    passLabel: '720',
    facts: [
      { label: 'Questions', value: '60' },
      { label: 'Format', value: 'Scenario-based multiple choice' },
      { label: 'Duration', value: '120 minutes' },
      { label: 'Passing score', value: '720 / 1,000 (scaled)' },
      { label: 'Scenarios', value: '4 of 6 selected randomly' },
      { label: 'Cost', value: 'US$125, before any partner discount' },
      { label: 'Access', value: 'Organizations in the Claude Partner Network' },
      { label: 'Delivery', value: 'Online with a proctor, or at a Pearson VUE test center' },
      { label: 'Retakes', value: 'After 14, 30, then 90 days; up to 4 attempts in 12 months' },
      { label: 'Validity', value: '12 months, with a free renewal assessment' },
    ],
  },

  domains: [
    { id: 1, name: 'Agentic Architecture & Orchestration', weight: 27, topics: ['Agentic loops', 'stop_reason', 'hub-and-spoke', 'Task tool', 'hooks', 'fork_session'], docs: ['domain1/overview', 'domain1/agentic-loops', 'domain1/multi-agent', 'domain1/hooks', 'domain1/session-management'] },
    { id: 2, name: 'Tool Design & MCP Integration', weight: 18, topics: ['Tool descriptions', 'MCP error structure', 'tool scoping', 'tool_choice'], docs: ['domain2/overview', 'domain2/tool-descriptions', 'domain2/mcp-errors', 'domain2/tool-scoping'] },
    { id: 3, name: 'Claude Code Configuration & Workflows', weight: 20, topics: ['CLAUDE.md hierarchy', 'plan mode', 'slash commands', 'CI/CD', 'Agent Skills'], docs: ['domain3/overview', 'domain3/claude-md', 'domain3/plan-mode', 'domain3/cicd'] },
    { id: 4, name: 'Prompt Engineering & Structured Output', weight: 20, topics: ['JSON schemas', 'few-shot', 'validation retry loops', 'Batch API', 'strict mode'], docs: ['domain4/overview', 'domain4/structured-output', 'domain4/batch-api', 'domain4/few-shot'] },
    { id: 5, name: 'Context Management & Reliability', weight: 15, topics: ['Attention dilution', 'context strategies', 'escalation patterns', 'confidence calibration'], docs: ['domain5/overview', 'domain5/context-strategies', 'domain5/escalation'] },
  ],

  levels: [
    { id: 'basic', label: 'Basic', tests: 'Recall of a single concept: what does X mean?', scenario: false },
    { id: 'intermediate', label: 'Intermediate', tests: 'Applied understanding: what is wrong with this approach?', scenario: false },
    { id: 'advanced', label: 'Advanced', tests: 'Trade-offs across several concepts.', scenario: false },
    { id: 'exam', label: 'Exam Ready', tests: 'A full scenario with business context, like the real exam.', scenario: true },
  ],

  scenarios: {
    intro: 'Four scenarios are randomly selected at exam time. Every question is anchored to one of them: you are the architect of a specific production system, not answering in the abstract.',
    items: [
      { title: 'Customer Support Resolution Agent', domains: [1, 2, 5], desc: 'Building a support agent using the Claude Agent SDK with MCP tools (get_customer, lookup_order, process_refund, escalate_to_human). Target: 80%+ first-contact resolution.' },
      { title: 'Code Generation with Claude Code', domains: [3, 5], desc: 'Using Claude Code for code generation, refactoring, debugging, and documentation with CLAUDE.md configurations, custom slash commands, and plan mode.' },
      { title: 'Multi-Agent Research System', domains: [1, 2, 5], desc: 'A coordinator agent delegating to specialist subagents: web search, document analysis, synthesis, and report generation. Produces comprehensive cited reports.' },
      { title: 'Developer Productivity with Claude', domains: [1, 2, 3], desc: 'An agent helping engineers explore codebases, understand legacy systems, generate boilerplate, and automate repetitive tasks using built-in tools and MCP servers.' },
      { title: 'Claude Code for Continuous Integration', domains: [3, 4], desc: 'Integrating Claude Code into CI/CD pipelines for automated code review, test generation, and PR feedback. Designing prompts that minimize false positives.' },
      { title: 'Structured Data Extraction', domains: [4, 5], desc: 'Extracting structured information from unstructured documents, validating output with JSON schemas, and handling edge cases gracefully with retry loops.' },
    ],
  },

  audience: {
    intro: 'The ideal candidate typically has 6+ months of practical experience with:',
    points: [
      'Building agentic applications using the Claude Agent SDK (multi-agent orchestration, tool integration, hooks)',
      'Configuring Claude Code for team workflows using CLAUDE.md files, Agent Skills, and MCP server integrations',
      'Designing Model Context Protocol (MCP) tool and resource interfaces for backend system integration',
      'Engineering prompts that produce reliable structured output using JSON schemas, few-shot examples, and validation patterns',
      'Managing context windows effectively across long documents, multi-turn conversations, and multi-agent handoffs',
      'Integrating Claude into CI/CD pipelines for automated code review, test generation, and pull request feedback',
      'Making sound escalation and reliability decisions, including error handling, human review, and self-evaluation',
    ],
  },

  plan: {
    title: '6-week study plan',
    phases: [
      { when: 'Weeks 1–2', title: 'Claude API & core concepts', tasks: 'Complete Anthropic Academy courses on Skilljar. Master the API fundamentals: messages, tools, stop_reason. Build a simple agentic loop from scratch.' },
      { when: 'Week 3', title: 'Agent SDK & multi-agent orchestration', tasks: 'Study the Agent SDK documentation. Build a coordinator-subagent system. Practice with the Task tool (now called Agent in the docs), hooks, and context passing patterns. Focus on Domain 1.' },
      { when: 'Week 4', title: 'MCP & tool design', tasks: 'Learn MCP tool interface design: descriptions, error structure (isError, errorCategory, isRetryable), tool scoping. Configure .mcp.json. Focus on Domain 2.' },
      { when: 'Week 5', title: 'Claude Code & prompt engineering', tasks: 'Configure CLAUDE.md hierarchies, set up custom slash commands and hooks. Practice structured output with JSON schemas and validation retry loops. Domains 3 & 4.' },
      { when: 'Week 6', title: 'Context management + mock exam', tasks: 'Study context strategies and escalation patterns. Complete the full practice set on this site. Work through the sample questions in the official exam guide before booking.' },
    ],
  },

  resources: [
    { title: 'Anthropic Academy (Skilljar)', url: 'https://anthropic.skilljar.com', desc: 'Free courses on Claude, Claude Code and MCP' },
    { title: 'Agent SDK documentation', url: 'https://code.claude.com/docs/en/agent-sdk/overview', desc: 'Agent loop, tools, hooks, sessions' },
    { title: 'Claude Code documentation', url: 'https://code.claude.com/docs/en/overview', desc: 'CLAUDE.md, plan mode, CI/CD' },
    { title: 'Tool use documentation', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview', desc: 'tool_choice, strict mode, MCP' },
    { title: 'MCP documentation', url: 'https://modelcontextprotocol.io/docs/getting-started/intro', desc: 'Protocol, error structure, servers' },
    { title: 'Official exam guide, version 1.2 (PDF)', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf', desc: 'Domain weights, task statements and sample questions' },
    { title: 'Pearson VUE: Claude certifications', url: 'https://www.pearsonvue.com/us/en/anthropic.html', desc: 'Booking, rescheduling and retake rules' },
  ],
  extraDocs: ['exam-scenarios'],
  disclaimer: 'Community study resource. Not affiliated with Anthropic.',
};

export default track;
