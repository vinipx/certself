import type { Flashcard } from '@site/src/lib/types';

const items: Flashcard[] = [
  // Domain 1: Build
  { id: 1, domain: 1, front: 'When is create_agent a better choice than create_deep_agent?', back: 'When you want a small harness and will add only the parts you need.\n\ncreate_deep_agent already includes files, subagents and summarization, for long and complex tasks.' },
  { id: 2, domain: 1, front: 'What is the difference between AGENTS.md and SKILL.md?', back: 'AGENTS.md is always loaded in full. SKILL.md is loaded when needed.\n\nThe agent first sees only a skill\'s name and description.' },
  { id: 3, domain: 1, front: 'What is the difference between node-style and wrap-style middleware hooks?', back: 'Node-style hooks run at one point. Wrap-style hooks run around a call.\n\nUse a wrap-style hook to retry, cache or skip a model or tool call.' },
  { id: 4, domain: 1, front: 'What does a deep agent do with a very large tool result?', back: 'It saves the result to a file and keeps the path and a short preview.\n\nThis is called offloading. The default limit is 20,000 tokens.' },
  { id: 5, domain: 1, front: 'What does a sandbox not protect you from?', back: 'Hidden instructions that make the agent misuse what is inside the sandbox.\n\nThat is why secrets should stay outside it.' },
  { id: 6, domain: 1, front: 'Can the model see runtime context?', back: 'No, not unless a tool, middleware or other code adds it to the prompt or messages.\n\nUse it for user IDs, connections and other data for one run.' },
  // Domain 2: Test
  { id: 7, domain: 2, front: 'When should you use a code evaluator instead of an LLM-as-judge?', back: 'When a fixed rule can decide, such as valid JSON or an exact label.\n\nUse a judge for tone, clarity and meaning.' },
  { id: 8, domain: 2, front: 'What does an offline evaluator have that an online one doesn\'t?', back: 'Reference outputs, the expected answers stored in a dataset.\n\nLive traffic doesn\'t come with expected answers.' },
  { id: 9, domain: 2, front: 'What do repetitions do in an experiment?', back: 'They run each example several times, so one lucky run counts for less.\n\nLangSmith shows the average, and you can open the standard deviation.' },
  { id: 10, domain: 2, front: 'What is an evaluator\'s alignment score?', back: 'The percentage of examples where the judge agrees with the human expert.\n\nImprove it by reading the disagreements and changing the judge\'s prompt.' },
  { id: 11, domain: 2, front: 'What is backtesting?', back: 'Running a new version on past production requests.\n\nIt shows how the version handles real traffic before users see it.' },
  { id: 12, domain: 2, front: 'When is pairwise evaluation useful?', back: 'When two outputs are easy to compare but hard to score.\n\nChoosing the better of two summaries is a common example.' },
  // Domain 3: Deploy
  { id: 13, domain: 3, front: 'What is the difference between an assistant and a revision?', back: 'An assistant is a configuration of a graph. A revision is a version of a deployment.\n\nNew prompt: update the assistant. New code or secret: create a revision.' },
  { id: 14, domain: 3, front: 'What is the difference between a thread and a run?', back: 'A thread is the saved state of a conversation. A run is one execution.\n\nA run can use a thread, or run without one.' },
  { id: 15, domain: 3, front: 'What is the difference between authentication and authorization?', back: 'Authentication checks who you are. Authorization decides what you may do.\n\nThe handlers are @auth.authenticate and @auth.on.' },
  { id: 16, domain: 3, front: 'What are the three durability modes?', back: 'sync, async and exit.\n\nsync saves before the next step. async saves during the next step. exit saves only when the run ends.' },
  { id: 17, domain: 3, front: 'Can you move a LangSmith organization or deployment to another region?', back: 'No.\n\nThe region is set when the organization is created, and its deployments follow it.' },
  { id: 18, domain: 3, front: 'What do checkpoints and the store each remember?', back: 'Checkpoints remember one thread. The store remembers across threads.\n\nAgent Server sets up both, so don\'t add them in graph code.' },
  // Domain 4: Monitor
  { id: 19, domain: 4, front: 'What are a run, a trace and a thread?', back: 'A run is one step, a trace is one operation, and a thread is one conversation.\n\nA thread contains traces, and a trace contains runs.' },
  { id: 20, domain: 4, front: 'How do you group traces into a thread?', back: 'Send the same thread_id in the metadata of every turn.\n\nAdd it to child runs too, or their tokens and cost are left out of the thread\'s totals.' },
  { id: 21, domain: 4, front: 'What is the difference between Insights and an online evaluator?', back: 'Insights finds patterns you don\'t know yet. An online evaluator scores something you have defined.' },
  { id: 22, domain: 4, front: 'Which costs do you have to send to LangSmith yourself?', back: 'Costs of steps that are not model calls, such as paid tools and search.\n\nModel calls to common providers are priced automatically.' },
  { id: 23, domain: 4, front: 'When does a multi-turn evaluator run?', back: 'Once a thread has been quiet for the set idle time, 10 minutes by default.\n\nIt then scores the whole conversation.' },
  { id: 24, domain: 4, front: 'Which five metrics can a LangSmith alert watch?', back: 'Run count, cost, errors, feedback score and latency.\n\nEach alert covers one environment of one agent.' },
];

export default items;
