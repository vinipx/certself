import type { CheatsheetItem } from '@site/src/lib/types';

const items: CheatsheetItem[] = [
  // Domain 1
  { id: 1, domain: 1, tag: 'Harness', title: 'Pick the harness', body: 'Start with create_agent and add what you need. Use create_deep_agent for long tasks with files and subagents, LangGraph for custom flows, and Managed Agents when LangSmith should host it.' },
  { id: 2, domain: 1, tag: 'Context', title: 'Where does it belong?', body: 'Always needed: AGENTS.md. Sometimes needed: a skill. Heavy work with a short result: a subagent. Data that only tools need: runtime context.' },
  { id: 3, domain: 1, tag: 'Middleware', title: 'Pick the hook', body: 'To retry, cache or skip a call, wrap it. To check or stop before a model call, use before_model. before_agent and after_agent run once per invocation.', code: 'before_agent -> [before_model -> wrap_model_call -> after_model -> wrap_tool_call]* -> after_agent' },
  { id: 4, domain: 1, tag: 'Sandboxes', title: 'Secrets stay outside', body: 'Never put a key in a sandbox, not even a short-lived one. Use a tool that runs outside it, or a proxy that adds the credentials.' },
  // Domain 2
  { id: 5, domain: 2, tag: 'Evaluators', title: 'Pick the evaluator', body: 'A rule decides: code. It takes judgment: LLM-as-judge. Easy to compare but hard to score: pairwise. One number for a whole experiment: summary.' },
  { id: 6, domain: 2, tag: 'Evaluators', title: 'Offline or online', body: 'Offline runs on a dataset and can use reference answers. Online runs on live traffic and can\'t. Safety, format and tone checks work in both.' },
  { id: 7, domain: 2, tag: 'Experiments', title: 'Is the difference real?', body: 'Use repetitions and enough examples before you trust a small lead. Then check the regressions, because a better average can hide broken cases.' },
  // Domain 3
  { id: 8, domain: 3, tag: 'Deployment', title: 'What to change', body: 'Code or secret: new revision. Prompt or model: assistant. Assistant updates replace the whole configuration, so send every field.' },
  { id: 9, domain: 3, tag: 'Security', title: 'Who and what', body: '@auth.authenticate answers "who are you?". @auth.on answers "what may you do?". If signed-in users see each other\'s threads, authorization is missing.' },
  { id: 10, domain: 3, tag: 'Durability', title: 'Durability modes', body: 'sync saves before the next step. async, the Agent Server default, saves during it. exit saves only at the end. Steps can repeat after a crash, so make outside actions safe to repeat.' },
  // Domain 4
  { id: 11, domain: 4, tag: 'Tracing', title: 'Run, trace, thread', body: 'One step, one operation, one conversation. Use the same thread_id on every turn and on child runs, or the thread\'s cost will be too low.' },
  { id: 12, domain: 4, tag: 'Production', title: 'Which signal', body: 'One bad request: its trace. Unknown patterns: Insights. A known quality: online evaluator. A warning: alert. A trend: dashboard.' },
];

export default items;
