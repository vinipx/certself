import type { Track } from '@site/src/lib/types';

const track: Track = {
  kind: 'certification',
  name: 'Claude Certified Architect, Foundations',
  shortName: 'Claude Architect',
  // Carried over from the live site as is. Re-check the facts, then add verifiedOn: 'YYYY-MM-DD'.
  summary: 'Community study guide for the Claude Certified Architect Foundations exam, with scenario-based practice and links to official documentation.',
  topics: ['ai', 'architecture'],
  technologies: ['Claude', 'Agent SDK', 'MCP', 'Claude Code', 'Prompt engineering'],
  accent: { base: '#c97b62', dark: '#9f5a43' },

  assessment: {
    questions: 60,
    minutes: 120,
    passPercent: 72,
    passLabel: '720',
    facts: [
      { label: 'Questions', value: '60' },
      { label: 'Format', value: 'Multiple choice, 1 correct answer' },
      { label: 'Duration', value: '120 minutes' },
      { label: 'Passing score', value: '720 / 1,000 (scaled)' },
      { label: 'Scenarios', value: '4 of 6 selected randomly' },
      { label: 'Access', value: 'Claude Partner Network' },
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
      { title: 'Developer Productivity Tools', domains: [1, 2, 3], desc: 'An agent helping engineers explore codebases, understand legacy systems, generate boilerplate, and automate repetitive tasks using built-in tools and MCP servers.' },
      { title: 'Claude Code for CI/CD', domains: [3, 4], desc: 'Integrating Claude Code into CI/CD pipelines for automated code review, test generation, and PR feedback. Designing prompts that minimize false positives.' },
      { title: 'Structured Data Extraction', domains: [4, 5], desc: 'Extracting structured information from unstructured documents, validating output with JSON schemas, and handling edge cases gracefully with retry loops.' },
    ],
  },

  audience: {
    intro: 'The ideal candidate has 6+ months of hands-on production experience with:',
    points: [
      'Building agentic applications using the Claude Agent SDK (multi-agent orchestration, tool integration, hooks)',
      'Configuring Claude Code for team workflows using CLAUDE.md files, Agent Skills, and MCP server integrations',
      'Designing Model Context Protocol (MCP) tool and resource interfaces for backend system integration',
      'Engineering prompts that produce reliable structured output using JSON schemas, few-shot examples, and validation patterns',
      'Managing context windows effectively across long documents, multi-turn conversations, and multi-agent handoffs',
      'Integrating Claude into CI/CD pipelines for automated code review, test generation, and pull request feedback',
    ],
  },

  plan: {
    title: '6-week study plan',
    phases: [
      { when: 'Weeks 1–2', title: 'Claude API & core concepts', tasks: 'Complete Anthropic Academy courses on Skilljar. Master the API fundamentals: messages, tools, stop_reason, streaming. Build a simple agentic loop from scratch.' },
      { when: 'Week 3', title: 'Agent SDK & multi-agent orchestration', tasks: 'Study the Agent SDK documentation. Build a coordinator-subagent system. Practice with the Task tool, hooks, and context passing patterns. Focus on Domain 1.' },
      { when: 'Week 4', title: 'MCP & tool design', tasks: 'Learn MCP tool interface design: descriptions, error structure (isError, errorCategory, isRetryable), tool scoping. Configure .mcp.json. Focus on Domain 2.' },
      { when: 'Week 5', title: 'Claude Code & prompt engineering', tasks: 'Configure CLAUDE.md hierarchies, set up custom slash commands and hooks. Practice structured output with JSON schemas and validation retry loops. Domains 3 & 4.' },
      { when: 'Week 6', title: 'Context management + mock exam', tasks: 'Study context strategies and escalation patterns. Complete the full practice set on this site. Take the official 60-question practice exam before booking.' },
    ],
  },

  resources: [
    { title: 'Anthropic Academy (Skilljar)', url: 'https://anthropic.skilljar.com', desc: '13 free preparation courses' },
    { title: 'Agent SDK documentation', url: 'https://platform.claude.com/docs/en/agent-sdk/overview', desc: 'Agent loop, tools, hooks, sessions' },
    { title: 'Claude Code documentation', url: 'https://code.claude.com/docs/en/overview', desc: 'CLAUDE.md, plan mode, CI/CD' },
    { title: 'Tool use documentation', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview', desc: 'tool_choice, strict mode, MCP' },
    { title: 'MCP documentation', url: 'https://modelcontextprotocol.io/docs', desc: 'Protocol, error structure, servers' },
    { title: 'Official exam guide PDF', url: 'https://everpath-course-content.s3-accelerate.amazonaws.com/instructor/8lsy243ftffjjy1cx9lm3o2bw/public/1773274827/Claude+Certified+Architect+%E2%80%93+Foundations+Certification+Exam+Guide.pdf', desc: 'Domain weightings and task statements' },
  ],
  extraDocs: ['exam-scenarios'],
  disclaimer: 'Community study resource. Not affiliated with Anthropic.',
};

export default track;
