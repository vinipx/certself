import type { Question } from '@site/src/lib/types';

const items: Question[] = [

  // ─── DOMAIN 1 — Agentic Architecture & Orchestration ────────────────────

  // BASIC
  {
    id: 1, domain: 1, level: 'basic',
    text: 'In an agentic loop, what does a `stop_reason` value of `"tool_use"` indicate?',
    options: [
      'Claude is requesting that a tool be executed and its result fed back',
      'Claude has finished the task and no further action is needed',
      'The agentic loop has exceeded its configured maximum iteration count limit and was terminated',
      'Claude encountered an unrecoverable error and cannot continue',
    ],
    correct: 0,
    explanation: '`stop_reason: "tool_use"` means Claude wants to invoke one or more tools. Your loop must execute those tools, append the results to the conversation history, and call Claude again. The loop only terminates when `stop_reason` is `"end_turn"` (or a budget/turn limit is hit).',
    refs: [
      { label: 'Agent SDK — how the loop works', url: 'https://code.claude.com/docs/en/agent-sdk/agent-loop' },
      { label: 'Tool use overview', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
    ],
  },
  {
    id: 2, domain: 1, level: 'basic',
    text: 'What does `stop_reason: "end_turn"` signal in an agentic loop?',
    options: [
      'A tool execution failed and must be retried by the loop handler',
      'Claude has completed its response and the loop should terminate',
      'The model ran out of available context window space mid-response',
      'The user must provide additional input before the loop continues',
    ],
    correct: 1,
    explanation: '`end_turn` means Claude has produced a final text-only response with no pending tool calls. This is the correct loop termination signal. Do not check text content or other heuristics to decide when to stop — always use `stop_reason`.',
    refs: [
      { label: 'Agent SDK — how the loop works', url: 'https://code.claude.com/docs/en/agent-sdk/agent-loop' },
    ],
  },
  {
    id: 3, domain: 1, level: 'basic',
    text: 'What is the role of a coordinator agent in a hub-and-spoke multi-agent architecture?',
    options: [
      'To execute all tool calls directly without delegating to others',
      'To act as a proxy relay between subagents and external tool APIs',
      'To decompose tasks, delegate to subagents, and aggregate results',
      'To store a shared memory space accessible by all active subagents',
    ],
    correct: 2,
    explanation: 'In hub-and-spoke, the coordinator is the central hub. It decomposes the task, delegates to specialist subagents, routes information, and aggregates results. Subagents communicate only through the coordinator — never directly with each other.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },
  {
    id: 4, domain: 1, level: 'basic',
    text: 'Which SDK option caps the number of tool-use turns in an agentic loop?',
    options: [
      'max_iterations',
      'turn_limit',
      'stop_after',
      'max_turns',
    ],
    correct: 3,
    explanation: '`max_turns` (Python) / `maxTurns` (TypeScript) limits how many tool-use turns the loop can run. It counts tool-use turns only, not the final text response. `max_budget_usd` / `maxBudgetUsd` is the cost-based equivalent.',
    refs: [
      { label: 'Agent SDK — turns and budget', url: 'https://code.claude.com/docs/en/agent-sdk/agent-loop' },
    ],
  },
  {
    id: 5, domain: 1, level: 'basic',
    text: 'After a coordinator spawns a subagent using the Task tool, does the subagent automatically have access to the coordinator\'s conversation history?',
    options: [
      'No — subagents have isolated context and receive information only via their prompt',
      'Yes — the Agent SDK shares conversation context and tool results automatically between all agents',
      'Yes — subagents inherit context through the SDK\'s shared session state store',
      'Only if the coordinator explicitly sets `share_context: true` in the Task call',
    ],
    correct: 0,
    explanation: 'Subagents are isolated. They have no access to the coordinator\'s conversation history unless the coordinator explicitly includes the relevant information in the subagent\'s prompt.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },

  // INTERMEDIATE
  {
    id: 6, domain: 1, level: 'intermediate',
    text: 'A developer implements an agentic loop that checks `response.content[0].text` to decide whether to stop. What is wrong with this approach?',
    options: [
      'The content array may be empty or missing, causing a runtime index error',
      'Text content checks are unreliable — `stop_reason` is the authoritative signal',
      'The developer should check `response.content[0].type` instead of the `.text` field',
      'Nothing is wrong; this is a valid alternative approach to checking `stop_reason`',
    ],
    correct: 1,
    explanation: '`stop_reason` is the correct and only reliable termination signal. Parsing text content (e.g., looking for "Done" or "Finished") is an anti-pattern: Claude\'s phrasing varies and the text may contain the word even mid-task. Always use `stop_reason === "end_turn"` to terminate the loop.',
    refs: [
      { label: 'Agent SDK — how the loop works', url: 'https://code.claude.com/docs/en/agent-sdk/agent-loop' },
    ],
  },
  {
    id: 7, domain: 1, level: 'intermediate',
    text: 'A coordinator agent decomposes a research task into 3 fixed subtopics and consistently misses entire subject areas. What is the root cause?',
    options: [
      'The subagents are not returning their completed results back to the coordinator agent for aggregation',
      'The context window is too small to handle all aspects of the full topic',
      'Fixed decomposition is too narrow — the coordinator should adapt scope dynamically',
      'The web search tool is returning incomplete or low-quality search results',
    ],
    correct: 2,
    explanation: 'Fixed decomposition causes incomplete coverage when topics are broader or more complex than the preset subtopics. The coordinator should analyze the query and dynamically determine how many subtopics to generate, not always route through a fixed pipeline. This is a task decomposition design flaw.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },
  {
    id: 8, domain: 1, level: 'intermediate',
    text: 'You want to spawn multiple subagents to run in parallel. How do you achieve this with the Task tool?',
    options: [
      'Set `parallel: true` in the Task tool configuration object for concurrent execution',
      'Call the Task tool separately, once per coordinator turn each time',
      'Use the `fork_session` function instead of the standard Task tool',
      'Emit multiple Task tool calls within a single coordinator response',
    ],
    correct: 3,
    explanation: 'Parallel subagent execution is triggered by emitting multiple Task tool calls in a single coordinator response (single turn). If you make separate Task calls across separate turns, they execute sequentially. The SDK interprets multiple tool calls in one response as concurrent invocations.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },
  {
    id: 9, domain: 1, level: 'intermediate',
    text: 'When passing context from a web search subagent to a synthesis subagent, what should the coordinator include to preserve attribution?',
    options: [
      'Structured data separating content from metadata like source URLs and page numbers',
      'Only the final text summary without source URLs; including metadata adds unnecessary token overhead cost',
      'A plain text blob of all findings concatenated together without structure',
      'A reference to the shared session ID where the subagent results are stored',
    ],
    correct: 0,
    explanation: 'The coordinator should use structured data to separate content (what was found) from metadata (where it came from — URLs, titles, page numbers). This allows the synthesis subagent to produce properly cited output and enables the coordinator to trace any finding back to its source for verification.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },
  {
    id: 10, domain: 1, level: 'intermediate',
    text: 'In the exam guide\'s wording, which tool does a coordinator use to spawn subagents?',
    options: [
      'Spawn',
      'Task',
      'Delegate',
      'SubAgent',
    ],
    correct: 1,
    explanation: 'The exam guide calls it the `Task` tool and says a coordinator\'s `allowedTools` must include "Task". Claude Code renamed the tool to `Agent` in version 2.1.63, and `Task` still works as an alias, so expect "Task" on the exam and "Agent" in the current docs. `allowedTools` pre-approves the tools it lists. It doesn\'t remove the ones it leaves out.',
    refs: [
      { label: 'Agent SDK: subagents', url: 'https://code.claude.com/docs/en/agent-sdk/subagents' },
      { label: 'Claude Code: subagents', url: 'https://code.claude.com/docs/en/sub-agents' },
    ],
  },
  {
    id: 11, domain: 1, level: 'intermediate',
    text: 'A PostToolUse hook is best used to accomplish which of the following?',
    options: [
      'Block a tool from being called at all during the current session',
      'Override Claude\'s decision about which tool to invoke in the next step of the agentic loop',
      'Normalize heterogeneous data formats like timestamps before Claude processes them',
      'Ask the user for approval before a tool is allowed to run',
    ],
    correct: 2,
    explanation: 'A PostToolUse hook runs after the tool, but before Claude processes the result, so it can turn timestamps and codes from different tools into one format. It is too late to block the call or to ask for approval: a PreToolUse hook or a permission rule does that.',
    refs: [
      { label: 'Agent SDK — hooks documentation', url: 'https://code.claude.com/docs/en/agent-sdk/hooks' },
    ],
  },
  {
    id: 12, domain: 1, level: 'intermediate',
    text: 'You use `--resume <session-name>` to continue a prior investigation. After resuming, you notice Claude is reasoning from stale file analysis done before you modified several files. What should you do?',
    options: [
      'Restart the entire session from scratch with no prior context at all',
      'Use `fork_session` to create an independent branch from the stale point',
      'Simply re-run the previous prompt — Claude will automatically detect and process file changes',
      'Tell the resumed session which files changed so Claude re-analyzes them specifically',
    ],
    correct: 3,
    explanation: 'When resuming a session after code modifications, you must explicitly tell Claude which files changed. Claude will not automatically diff the file system against its prior analysis. Targeted re-analysis ("file X and Y were modified — please re-analyze them") is more efficient than full re-exploration and produces better results than relying on stale tool results.',
    refs: [
      { label: 'Claude Code — memory and sessions', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 13, domain: 1, level: 'intermediate',
    text: '`fork_session` is most appropriate when you want to:',
    options: [
      'Create independent exploration branches from a shared analysis baseline point',
      'Continue a previously suspended session with updated and corrected context information',
      'Run the same agent on multiple machines simultaneously for load balancing',
      'Share session state between two different coordinator agents in a pipeline',
    ],
    correct: 0,
    explanation: '`fork_session` creates parallel branches from a shared starting point — ideal when you want to explore two divergent approaches (e.g., two refactoring strategies, two testing architectures) without them interfering with each other. It is not for resuming sessions or distributed execution.',
    refs: [
      { label: 'Claude Code — sessions and forking', url: 'https://code.claude.com/docs/en/overview' },
    ],
  },

  // ADVANCED
  {
    id: 14, domain: 1, level: 'advanced',
    text: 'A financial workflow requires that `verify_identity` must always run before `process_payment`. A senior engineer proposes adding a clear system prompt instruction: "Always call verify_identity before process_payment." Why is this insufficient for a production financial system?',
    options: [
      'System prompt instructions are ignored when tools are present',
      'Claude cannot read multi-sentence system prompts reliably',
      'A prompt can still fail now and then, while a hook enforces the order every time',
      'The instruction would only apply during the first tool call, not subsequent calls',
    ],
    correct: 2,
    explanation: 'Prompt instructions influence Claude probabilistically — they work most of the time but have a measurable failure rate. For compliance-critical financial operations (identity verification before payment), "most of the time" is not acceptable. Programmatic prerequisites — hooks that literally block `process_payment` until `verify_identity` has returned a verified customer ID — provide guaranteed enforcement regardless of Claude\'s reasoning.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 15, domain: 1, level: 'advanced',
    text: 'A multi-agent research coordinator is slow and costly on simple questions, because it invokes all four subagents (web, document, synthesis, report) for every query. What should change?',
    options: [
      'Add a fifth "orchestration" subagent to manage the other four',
      'Switch to a fixed sequential pipeline with no dynamic routing',
      'Have the coordinator pick the subagents that each query needs',
      'Increase the context window size to accommodate all four subagents\' outputs',
    ],
    correct: 2,
    explanation: 'Always routing through the full pipeline is wasteful and can actually degrade quality (irrelevant subagents add noise). The coordinator should analyze each query and dynamically select only the subagents needed. A simple factual question might only need the web search subagent; a document-heavy analysis might skip web search entirely.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 16, domain: 1, level: 'advanced',
    text: 'You are designing a coordinator prompt for a multi-agent research system. Which prompt style leads to better subagent outcomes?',
    options: [
      'Step-by-step procedural instructions: "First search for X, then analyze Y, then synthesize Z"',
      'Goal-oriented prompts specifying research goals and quality criteria rather than procedural steps',
      'Single-sentence prompts to minimize token usage',
      'Prompts that list which tools each subagent should use in what order',
    ],
    correct: 1,
    explanation: 'Goal-oriented coordinator prompts ("Research the impact of X on Y, ensure findings are cited, cover both short-term and long-term effects") outperform procedural step-by-step instructions. Specifying the *what* and *quality bar* rather than the *how* allows subagents to adapt their approach based on what they discover, producing more thorough and accurate results.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },
  {
    id: 17, domain: 1, level: 'advanced',
    text: 'When should you start a new session with an injected structured summary rather than resuming a prior session with `--resume`?',
    options: [
      'Always — new sessions are always more reliable than resumed ones',
      'When the prior session\'s tool results are stale due to significant system state changes',
      'Only when the original session exceeded 100 turns',
      'When the task domain changes from one programming language to another',
    ],
    correct: 1,
    explanation: 'Resume (`--resume`) is effective when prior context is mostly still valid. When significant state changes have occurred (large refactors, database schema changes, dependency updates), the prior tool results become stale and can mislead Claude into reasoning from outdated assumptions. A fresh session with an injected structured summary of current state is more reliable in these cases.',
    refs: [
      { label: 'Claude Code — memory and sessions', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 18, domain: 1, level: 'advanced',
    text: 'An interception hook blocks a `process_refund` call when the refund amount exceeds $500 and redirects to `escalate_to_human`. A colleague argues this logic should be in the system prompt instead. What is the strongest argument against the system prompt approach?',
    options: [
      'System prompts cannot reference specific dollar thresholds',
      'Claude would ignore financial rules in system prompts',
      'A hook enforces the limit every time; a prompt instruction can fail',
      'System prompts are processed before tool definitions and cannot reference tool names',
    ],
    correct: 2,
    explanation: 'For business rule enforcement (refund thresholds, compliance gates), determinism is required. Hooks are code that executes deterministically — the rule fires every time without exception. A system prompt instruction might work 99% of the time, but for financial operations, 1% failure means real financial exposure. This is the fundamental programmatic vs prompt-based enforcement tradeoff.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 19, domain: 1, level: 'advanced',
    text: 'A large code review task is producing inconsistent results because Claude is missing interactions between files analyzed separately. What decomposition strategy addresses this?',
    options: [
      'Use a larger model with a bigger context window to process all files simultaneously',
      'Split into per-file local analysis passes followed by a separate cross-file integration pass',
      'Have Claude re-read the entire codebase after each file analysis',
      'Increase max_turns to allow more iterations',
    ],
    correct: 1,
    explanation: 'Attention dilution occurs when too many files are processed simultaneously. The correct pattern: (1) run focused per-file analysis passes where each file gets full attention, then (2) run a dedicated cross-file integration pass with summaries from step 1. This two-phase approach reliably surfaces cross-file issues without attention degradation.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },
  {
    id: 20, domain: 1, level: 'advanced',
    text: 'What is the key difference between `prompt chaining` and `dynamic adaptive decomposition` for task execution?',
    options: [
      'Prompt chaining uses multiple models; dynamic decomposition uses one',
      'Prompt chaining follows known steps; dynamic decomposition plans from findings',
      'Dynamic decomposition requires a coordinator agent; prompt chaining can run in a single agent',
      'Prompt chaining is cheaper; dynamic decomposition produces better results but at higher cost',
    ],
    correct: 1,
    explanation: 'Prompt chaining is best for workflows with known, fixed steps (e.g., file-by-file analysis → cross-file synthesis). Dynamic adaptive decomposition is for open-ended tasks where the full scope is unknown upfront — the plan adapts as findings emerge. A legacy codebase test coverage task uses dynamic decomposition because you don\'t know the structure or high-impact areas until you start exploring.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 21, domain: 1, level: 'advanced',
    text: 'A subagent fails to retrieve data from a slow external API (timeout). What is the correct error-handling architecture?',
    options: [
      'Return an empty result set and let the coordinator decide what to do',
      'Pass the error to the coordinator at once, without any local retry',
      'Retry locally first, then report the failure with any partial results',
      'Log the error silently and continue as if the tool call succeeded',
    ],
    correct: 2,
    explanation: 'Subagents should attempt local recovery for transient errors (timeouts, temporary unavailability) before escalating. When escalating, they must return structured context: what data was retrieved before failure, what failed and why, and whether retry is appropriate. Silent error suppression prevents coordinator recovery; immediate escalation without retry wastes resources on recoverable failures.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 2.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
      { label: 'Official exam guide v1.2: task statement 5.3', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // EXAM READY
  {
    id: 22, domain: 1, level: 'exam',
    scenario: 'Your customer support agent is resolving billing disputes 80% of the time on first contact, but 6% of transactions are processed without the mandatory identity verification step. The agent verifies identity with `get_customer`. The system prompt already says: "Always verify customer identity before processing any transaction."',
    text: 'What is the most appropriate fix?',
    options: [
      'Strengthen the system prompt instruction with more explicit wording',
      'Add few-shot examples demonstrating correct identity-first sequences',
      'Block the payment tools until `get_customer` has returned a verified customer ID',
      'Add a classifier that detects when Claude skips verification and triggers a retry',
    ],
    correct: 2,
    explanation: 'System prompt instructions and few-shot examples address probabilistic behavior — they reduce but cannot eliminate the failure rate. A 6% skip rate on financial identity verification is a compliance failure. Programmatic prerequisite gates (hooks that block payment tools until verification returns a valid ID) provide deterministic, guaranteed enforcement. The fix must be architectural, not prompt-based.',
    refs: [
      { label: 'Agent SDK: hooks', url: 'https://code.claude.com/docs/en/agent-sdk/hooks' },
      { label: 'Official exam guide v1.2: task statement 1.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 23, domain: 1, level: 'exam',
    scenario: 'Your coordinator agent delegates a broad research topic to specialist subagents. The search and document subagents return a URL and a title with each finding, and the coordinator pastes everything into the synthesis prompt as one block of text. The synthesis subagent\'s output has poor source attribution — it cannot identify which findings came from which source.',
    text: 'What caused this and what is the fix?',
    options: [
      'The synthesis subagent needs a larger context window to hold all sources',
      'The handoff loses the sources; pass each finding together with its URL and title',
      'The web search subagent is not returning URLs in its results',
      'Attribution requires a dedicated attribution subagent in the pipeline',
    ],
    correct: 1,
    explanation: 'The subagents did return their sources, but the link between a finding and its source is lost when everything becomes one block of text. Structured data, such as a list in which each finding has its content, URL and title, keeps them together. The synthesis subagent can then cite each claim.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.3', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 24, domain: 1, level: 'exam',
    scenario: 'An engineer asks your developer productivity agent to "add comprehensive tests to this legacy codebase." The agent immediately starts writing tests for the first file it finds, without understanding the codebase structure.',
    text: 'What task decomposition pattern should the agent use?',
    options: [
      'Prompt chaining: write tests for each file in alphabetical order',
      'Adaptive decomposition: map the code, set priorities, and adjust the plan',
      'Parallel decomposition: spawn one subagent per file simultaneously',
      'Sequential fixed pipeline: analyze → write → run → fix',
    ],
    correct: 1,
    explanation: 'Open-ended tasks on unknown systems require dynamic adaptive decomposition. The agent cannot know the right approach until it understands the codebase. Phase 1: map the structure and understand the domain. Phase 2: identify high-impact, under-tested areas. Phase 3: create a prioritized plan that adapts as dependencies and test complexity emerge. This contrasts with prompt chaining, which requires knowing the steps upfront.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 25, domain: 1, level: 'exam',
    scenario: 'A research pipeline\'s first draft covers every topic, but two sections are shallow. The other sections are good, and the budget doesn\'t allow a second full run.',
    text: 'What should the coordinator do?',
    options: [
      'Re-run the entire pipeline from scratch',
      'Let the synthesis subagent expand the two sections on its own',
      'Send targeted queries for the two sections, and run the synthesis again',
      'Ask the end user to write more about the two sections',
    ],
    correct: 2,
    explanation: 'The coordinator compares the draft with the goal, finds the gaps, and delegates only the missing research. The good sections stay, and the cost stays low. The synthesis subagent has no new evidence, so expanding the text alone adds words and not depth. A full second run doesn\'t fit the budget.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 26, domain: 1, level: 'exam',
    scenario: 'A customer contacts support with three separate issues: a billing error, a failed delivery, and a missing account credit. Your agent is handling them sequentially and missing interactions between them (the billing error and missing credit are related).',
    text: 'What is the correct architectural approach?',
    options: [
      'Handle each issue in a separate session to avoid context contamination',
      'Have the customer resubmit each issue separately',
      'Split it into three items, investigate them with shared context, and resolve them together',
      'Use a larger context window, and work through the three issues in the order they were raised',
    ],
    correct: 2,
    explanation: 'Multi-concern requests should be decomposed into parallel investigation tracks that share context (so the billing/credit relationship is visible to both tracks), then synthesized into a unified resolution. Sequential handling misses cross-issue relationships. Separate sessions destroy the shared context needed to detect interactions. This is parallel decomposition with shared context — a core orchestration pattern.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 27, domain: 1, level: 'exam',
    scenario: 'Your agent has resolved a complex billing dispute but cannot resolve a technical account issue that requires backend engineering access. It must hand off to a human agent, who can\'t see the conversation and has other cases waiting.',
    text: 'What should the handoff summary include?',
    options: [
      'A link to the conversation transcript, which the human agent can open later',
      'Customer ID, root cause, actions taken, refunds, and recommended next step',
      'A single sentence summary of the issue',
      'The full raw conversation history in JSON format',
    ],
    correct: 1,
    explanation: 'Human agents receiving escalations typically do not have access to the full conversation transcript or AI session context. The structured handoff summary must be self-contained: customer ID (for lookup), root cause (what was determined), actions taken (what the AI already did, including any credits applied), and recommended next action (what the human should do first). This prevents duplicate actions and allows the human to work from a cold start.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // ─── DOMAIN 2 — Tool Design & MCP Integration ────────────────────────────

  // BASIC
  {
    id: 28, domain: 2, level: 'basic',
    text: 'What is the primary mechanism Claude uses to decide which tool to invoke?',
    options: [
      'The tool name only — Claude does not read or parse the tool description text at all',
      'The tool description, which explains purpose, expected inputs, and boundaries',
      'The order in which tools appear in the tools array sent to the API',
      'A separate routing system prompt that maps user intents to tool names',
    ],
    correct: 1,
    explanation: 'Tool descriptions are the primary selection mechanism. Claude reads each tool\'s description to determine which tool is appropriate for the current task. Weak, minimal, or overlapping descriptions directly cause misrouting. This is why investing in clear, differentiated descriptions is critical for reliable tool use.',
    refs: [
      { label: 'Tool use overview', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
    ],
  },
  {
    id: 29, domain: 2, level: 'basic',
    text: 'An MCP tool encounters a permanent business rule violation (refund exceeds the allowed maximum). Which `isRetryable` value should the error response include?',
    options: [
      'true',
      'null',
      'false',
      'The field should be omitted for business errors',
    ],
    correct: 2,
    explanation: 'Business rule violations are not retryable — retrying with the same parameters will always produce the same error. Setting `isRetryable: false` signals this to the agent, preventing wasted retry attempts. Transient errors (timeouts, temporary service unavailability) should use `isRetryable: true`.',
    refs: [
      { label: 'MCP documentation', url: 'https://modelcontextprotocol.io/specification/latest/server/tools' },
    ],
  },
  {
    id: 30, domain: 2, level: 'basic',
    text: 'Which list contains only valid types for the `tool_choice` parameter?',
    options: [
      '`always`, `never`, `auto`, and `tool`',
      '`required`, `optional`, `forced`, and `none`',
      '`auto`, `required`, `none`, and `function`',
      '`auto`, `any`, `tool`, and `none`',
    ],
    correct: 3,
    explanation: '`auto` lets Claude decide whether to call a tool. `any` makes Claude call one of the tools. `tool` makes Claude call the tool you name. `none` stops Claude from calling tools. The exam guide lists only the first three. `required` and `function` are not Claude API values, though other APIs use similar names. Several newer models, such as Opus 5.6 and Sonnet 5.6, reject `any` and forced selection with a 400 error. There, use `auto` with strict tools, or structured outputs.',
    refs: [
      { label: 'Define tools: control tool use', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
    ],
  },
  {
    id: 31, domain: 2, level: 'basic',
    text: 'What does the MCP `isError` flag on a tool response indicate?',
    options: [
      'The tool encountered a runtime error and the agent should handle the failure',
      'The tool call was rejected by the MCP server before execution even started due to invalid params',
      'Claude made an invalid tool call with wrong parameter types or values',
      'The tool result should be ignored and the agent should proceed without it',
    ],
    correct: 0,
    explanation: '`isError: true` on an MCP tool response means the tool was called successfully (no schema error) but encountered a runtime error during execution. The agent should read the error metadata and decide whether to retry, escalate, or continue with partial data.',
    refs: [
      { label: 'MCP documentation', url: 'https://modelcontextprotocol.io/specification/latest/server/tools' },
    ],
  },

  // INTERMEDIATE
  {
    id: 32, domain: 2, level: 'intermediate',
    text: 'You have two tools: `analyze_content` (description: "Analyzes content") and `analyze_document` (description: "Analyzes a document"). What problem will this cause in production?',
    options: [
      'Both tools will be called simultaneously for every request, causing duplicate data processing',
      'Unreliable tool selection — Claude misroutes because descriptions are identical',
      'Claude will refuse to use either tool due to the ambiguity in descriptions',
      'The tools will merge into a single logical tool inside the agent runtime',
    ],
    correct: 1,
    explanation: 'Identical or near-identical descriptions make it impossible for Claude to reliably distinguish between tools. With no functional differentiation, Claude will select unpredictably. The fix is to make each tool\'s description explicitly explain: (1) what it does differently, (2) its specific input format, (3) when to use it instead of similar alternatives.',
    refs: [
      { label: 'Tool use overview', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
    ],
  },
  {
    id: 33, domain: 2, level: 'intermediate',
    text: 'An MCP tool returns `{"isError": false, "content": []}` when a customer lookup finds no matching records. A different call returns `{"isError": true, "errorCategory": "permission"}` when the agent lacks database access. Why is this distinction important?',
    options: [
      'Both should return `isError: true` for consistent unified error handling across all tool responses',
      'The `isError` flag is optional and both responses need the same handling',
      'Empty results are a successful query; permission errors need different recovery',
      'Empty results and permission errors should be treated identically as no-data',
    ],
    correct: 2,
    explanation: 'This distinction is critical for agent recovery logic. `isError: false` + empty content = the query ran successfully, no records exist — do not retry. `isError: true` + permission error = the agent doesn\'t have access — retry won\'t help, escalation or credential rotation is needed. Treating them identically causes agents to retry successful queries or give up on fixable access errors.',
    refs: [
      { label: 'MCP documentation', url: 'https://modelcontextprotocol.io/specification/latest/server/tools' },
    ],
  },
  {
    id: 34, domain: 2, level: 'intermediate',
    text: 'A synthesis subagent is given access to 18 tools: web search, document analysis, database query, file read/write, email, calendar, and 12 others. What is the most likely consequence?',
    options: [
      'The subagent will use all 18 tools for every task, slowing performance down',
      'The MCP server will reject the connection due to the hard tool count limit',
      'The synthesis subagent will request a tool manifest from the coordinator agent',
      'Tool selection degrades — Claude makes worse decisions with too many options',
    ],
    correct: 3,
    explanation: 'Tool selection reliability degrades as the number of available tools increases, especially when many tools are outside the agent\'s core role. A synthesis agent with 18 tools will sometimes misuse web search or email tools. The principle is to scope each agent\'s tools to 4–5 role-relevant tools, with limited cross-role tools only for high-frequency needs.',
    refs: [
      { label: 'Tool use overview', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },
  {
    id: 35, domain: 2, level: 'intermediate',
    text: 'You want to ensure Claude always calls the `extract_structured_data` tool for a specific step in a pipeline, regardless of what the conversation context suggests. Which `tool_choice` configuration achieves this?',
    options: [
      '`tool_choice: {"type": "tool", "name": "extract_structured_data"}`',
      '`tool_choice: "auto"` which lets Claude decide based on conversation context',
      '`tool_choice: "any"` which guarantees some tool call but not a specific one',
      '`tool_choice: "required"` with the tool name passed in a separate parameter',
    ],
    correct: 0,
    explanation: 'Forced tool selection requires `{"type": "tool", "name": "tool_name"}`. This guarantees Claude calls that specific tool regardless of context. `"auto"` lets Claude decide freely. `"any"` requires *some* tool call but not a specific one. `"required"` is not a valid value.',
    refs: [
      { label: 'Tool use overview', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
    ],
  },
  {
    id: 36, domain: 2, level: 'intermediate',
    text: 'Your system prompt contains the phrase "analyze content from URLs." You have a tool named `analyze_content`. What unintended consequence might occur?',
    options: [
      'The system prompt phrase will completely override the tool description text',
      'The phrase "analyze content" will cause Claude to over-invoke that tool name',
      'No consequence — system prompts and tool descriptions are processed separately',
      'Claude will create a new virtual tool called "analyze content from URLs"',
    ],
    correct: 1,
    explanation: 'System prompt wording is keyword-sensitive and can create unintended tool associations. The phrase "analyze content" in a system prompt can cause Claude to over-invoke `analyze_content` in contexts where it is not appropriate. Always review system prompts for phrases that might conflict with or trigger tool name associations unexpectedly.',
    refs: [
      { label: 'Tool use overview', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
    ],
  },

  // ADVANCED
  {
    id: 37, domain: 2, level: 'advanced',
    text: 'You have a generic `analyze_document` tool that is being called for web results, PDFs, and database records with inconsistent quality. Each source needs different inputs and returns different fields. What is the best refactoring approach?',
    options: [
      'Add a `document_type` parameter to the existing tool and update the description',
      'Split it into one tool per source, each with its own inputs and outputs',
      'Add more few-shot examples showing correct document type handling',
      'Create a pre-routing tool that classifies the document type before calling `analyze_document`',
    ],
    correct: 1,
    explanation: 'The three sources have different inputs and outputs, so one tool can\'t describe a clear contract for all of them. A type parameter keeps that mixed contract. (For closely related operations on the same data, one tool with an action parameter can be the better design.) Splitting into `extract_web_results` (web content, returns structured web data), `parse_pdf_content` (PDFs, returns sections + metadata), and `query_database_record` (structured queries, returns typed fields) gives Claude distinct routing signals and produces more reliable, higher-quality outputs.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 2.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
      { label: 'Define tools', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
    ],
  },
  {
    id: 38, domain: 2, level: 'advanced',
    text: 'An MCP tool connects to a customer database and returns `{"isError": true, "errorCategory": "transient", "isRetryable": true, "message": "Connection timeout after 30s"}`. The agent is a subagent in a coordinator-subagent system. What should happen next?',
    options: [
      'The subagent should immediately propagate the error to the coordinator',
      'The subagent should retry, and report to the coordinator only if that fails',
      'The subagent should return empty results and continue',
      'The coordinator should restart the entire pipeline from scratch',
    ],
    correct: 1,
    explanation: 'Transient errors (`isRetryable: true`) should be handled locally by the subagent first — retry with appropriate back-off. Only when local recovery fails should the error propagate to the coordinator, along with: (1) what data was retrieved before the failure, (2) the specific error details, (3) what was attempted, (4) whether further retries are advisable. This preserves partial work and enables informed coordinator decisions.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 2.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 39, domain: 2, level: 'advanced',
    text: 'A web research subagent and a document analysis subagent both have a tool called `extract_information`. The coordinator occasionally routes document analysis requests to the wrong subagent. What is causing this and how should it be fixed?',
    options: [
      'The coordinator needs more context about which subagent to use — add routing instructions to the coordinator system prompt',
      'Rename both tools with role-specific names and update descriptions to eliminate overlap: e.g., `extract_web_search_results` vs `extract_document_sections`',
      'Merge the two subagents into one to eliminate ambiguity',
      'Add a `target_subagent` parameter to the Task tool call',
    ],
    correct: 1,
    explanation: 'Identical tool names across subagents create routing ambiguity at the coordinator level. The fix is to give each subagent\'s tools distinct, role-specific names that make the boundary obvious: `extract_web_search_results` (web subagent) vs `extract_document_sections` (document subagent). The coordinator can now route unambiguously based on the task type.',
    refs: [
      { label: 'Tool use overview', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
    ],
  },
  {
    id: 40, domain: 2, level: 'advanced',
    text: 'You want to validate all tool inputs against a strict schema and have the API enforce it, so that Claude doesn\'t leave out parameters or use the wrong type. What configuration achieves this?',
    options: [
      'Add a `validate: true` flag to the tool definition',
      'Set `strict: true` in the tool definitions',
      'Write a PostToolUse hook that validates inputs after the call',
      'Add explicit validation instructions to the tool description',
    ],
    correct: 1,
    explanation: 'With `strict: true`, the input follows your schema whenever the stop reason is `tool_use`. Check the stop reason, because a response can still be cut short. Instructions in a description only make correct input more likely, and a PostToolUse hook runs after the tool has already used the input.',
    refs: [
      { label: 'Strict tool use', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use' },
    ],
  },
  {
    id: 41, domain: 2, level: 'advanced',
    text: 'Several subagents work with the same MCP server, which has a tool for customer refunds. How should you configure access so that the reporting subagent can\'t trigger a refund?',
    options: [
      'Leave `process_refund` out of the reporting subagent\'s `allowedTools`, and list it for the others',
      'List `process_refund` only in the `tools` of the subagents that need it, not the reporting one',
      'Tell the reporting subagent in its system prompt that it must never call `process_refund`',
      'Set `tool_choice` to `auto`, so that the reporting subagent only calls tools that fit its task',
    ],
    correct: 1,
    explanation: 'A subagent\'s `tools` list decides which tools it has. A tool that isn\'t there can\'t be called. Leaving it out of `allowedTools` is not enough: that setting only pre-approves tools, so an unlisted tool still exists and can still be requested. Prompt instructions can fail, and `auto` leaves the choice to Claude.',
    refs: [
      { label: 'Agent SDK: subagents', url: 'https://code.claude.com/docs/en/agent-sdk/subagents' },
      { label: 'Agent SDK: configure permissions', url: 'https://code.claude.com/docs/en/agent-sdk/permissions' },
    ],
  },

  // EXAM READY
  {
    id: 42, domain: 2, level: 'exam',
    scenario: 'Your support agent has four MCP tools: `get_customer`, `lookup_order`, `process_refund`, and `escalate_to_human`. Over time, `get_customer` is being called for order-related queries and `lookup_order` is being called to fetch customer profiles. The tool descriptions are: `get_customer`: "Gets customer information" and `lookup_order`: "Gets order information."',
    text: 'What is the correct fix?',
    options: [
      'Rename the tools to `customer_tool` and `order_tool` for clarity',
      'Rewrite both descriptions with purpose, inputs, results, and when to use each',
      'Add a routing system prompt that maps keywords to tools',
      'Merge both tools into a single `get_record` tool with a `type` parameter',
    ],
    correct: 1,
    explanation: 'Claude chooses a tool by its description, and "Gets customer information" says too little. Each description should include: (1) exactly what it fetches, (2) the required input format (e.g., "Takes a `customer_id` string — use this when you have a customer ID, not an order ID"), (3) what it returns, and (4) when NOT to use it. Merging the tools hides the choice in a parameter, and Claude would still have to guess it.',
    refs: [
      { label: 'Define tools', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
      { label: 'Official exam guide v1.2: task statement 2.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 43, domain: 2, level: 'exam',
    scenario: 'Your extraction system calls an `extract_fields` MCP tool on a 500-document batch. For 12% of documents, the tool returns `{"isError": true, "errorCategory": "validation", "isRetryable": false, "message": "Document format not supported: .pages"}`.',
    text: 'How should the system handle these?',
    options: [
      'Retry each failed document three times before skipping',
      'Skip all failed documents without logging',
      'Log those files with their errors, finish the rest, and report the failures',
      'Halt the entire batch and fix the format issue before restarting',
    ],
    correct: 2,
    explanation: '`isRetryable: false` means retrying will not help — the format is unsupported and retrying the same document will always fail. The correct response is to: (1) skip these documents without retry, (2) log each failure with the document name and error details for operator review, (3) continue processing supported formats, (4) include a failure summary in the final report. Halting the entire batch is disproportionate when most documents are processable.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 2.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 44, domain: 2, level: 'exam',
    scenario: 'Your developer productivity agent uses built-in tools (Read, Write, Bash, Grep, Glob) plus 14 custom MCP tools for linting, type-checking, test running, deployment, database migration, and more. Engineers report the agent is using deployment tools during routine code exploration tasks.',
    text: 'What is the architectural fix?',
    options: [
      'Add system prompt instructions: "Do not use deployment tools during exploration"',
      'Reduce the total tool count to 5 by merging related tools',
      'Give each task phase its own tool set, and add deployment tools only for deployment',
      'Move deployment tools to a separate MCP server that stays connected in every session',
    ],
    correct: 2,
    explanation: 'The solution is task-scoped tool profiles — change which tools the agent is given for each task phase, with `tools`, `disallowedTools` or the MCP servers you connect. Exploration: read-only tools only. Development: add write and quality tools. Deployment: add deployment tools explicitly. A tool the agent doesn\'t have can\'t be called by accident, while a prompt instruction can fail. `allowedTools` alone is not enough, because it only pre-approves tools. A separate MCP server changes nothing while it stays connected during exploration.',
    refs: [
      { label: 'Agent SDK: configure permissions', url: 'https://code.claude.com/docs/en/agent-sdk/permissions' },
      { label: 'Agent SDK: custom tools', url: 'https://code.claude.com/docs/en/agent-sdk/custom-tools' },
    ],
  },

  // ─── DOMAIN 3 — Claude Code Configuration & Workflows ───────────────────

  // BASIC
  {
    id: 45, domain: 3, level: 'basic',
    text: 'What is CLAUDE.md and when does Claude Code read it?',
    options: [
      'A runtime configuration file passed via the `--config` flag each session',
      'A system prompt template stored in the Anthropic cloud service backend',
      'A markdown file in the project that Claude Code reads automatically at session start',
      'A configuration file that explicitly defines which tools Claude Code is allowed to use per session',
    ],
    correct: 2,
    explanation: 'CLAUDE.md is a markdown file you place in your project (typically at the root) that Claude Code reads automatically at session start. It provides persistent project context — coding standards, architectural decisions, naming conventions, review checklists — without requiring you to re-explain them every session.',
    refs: [
      { label: 'Claude Code overview — CLAUDE.md', url: 'https://code.claude.com/docs/en/overview' },
      { label: 'Claude Code — store instructions and memory', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 171, domain: 3, level: 'basic',
    text: 'A project has a root CLAUDE.md and another one in `/frontend`. Claude edits a file in `/frontend`. What does Claude Code do with the two files?',
    options: [
      'It uses only the `/frontend` file, because that one is closer to the edited file',
      'It uses only the root file, because project rules replace those in subdirectories',
      'It uses whichever of the two files was changed most recently in the repository',
      'It adds both files to the context, and neither one replaces the other',
    ],
    correct: 3,
    explanation: 'CLAUDE.md files are combined, not overridden. The root file loads at launch, and the `/frontend` file loads once Claude works with a file there. If two instructions contradict each other, Claude may pick either one, so remove the conflict instead of counting on the closer file to win.',
    refs: [
      { label: 'Claude Code: how CLAUDE.md files load', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 47, domain: 3, level: 'basic',
    text: 'When should you use plan mode in Claude Code?',
    options: [
      'Before irreversible or high-impact operations, to review plans before execution',
      'For every task without exception, to review Claude\'s full reasoning process before it acts',
      'Only when working with files that are larger than 1MB in total size',
      'When you want Claude to run autonomously without any human interaction',
    ],
    correct: 0,
    explanation: 'Plan mode is a human review checkpoint before execution. Use it before: large refactors, database migrations, CI/CD deployments, anything that modifies many files, or any operation that is difficult to reverse. Claude shows its plan; you can approve, modify, or cancel before a single line of code changes.',
    refs: [
      { label: 'Claude Code overview', url: 'https://code.claude.com/docs/en/overview' },
    ],
  },
  {
    id: 48, domain: 3, level: 'basic',
    text: 'What does `permissionMode: "acceptEdits"` do in the Claude Agent SDK?',
    options: [
      'Asks the user to approve every file operation, one at a time',
      'Auto-approves file edits, while most other tools keep their usual checks',
      'Limits the agent to reading files, so that nothing can be changed',
      'Applies the edits that an external code review tool has suggested',
    ],
    correct: 1,
    explanation: '`acceptEdits` auto-approves file edits and common filesystem commands such as `mkdir` and `mv` inside the working directory. Other Bash commands and tools still go through the normal permission checks. It approves changes instead of limiting them, so it doesn\'t protect any file.',
    refs: [
      { label: 'Agent SDK: configure permissions', url: 'https://code.claude.com/docs/en/agent-sdk/permissions' },
    ],
  },

  // INTERMEDIATE
  {
    id: 49, domain: 3, level: 'intermediate',
    text: 'Your team has a monorepo with a React frontend in `/frontend` and a Python API in `/backend`. You want different coding standards for each. How should you structure your CLAUDE.md files?',
    options: [
      'Use one root CLAUDE.md with all standards and section headers for each language',
      'Use environment variables to switch between different configuration profiles',
      'Root CLAUDE.md for shared rules plus subdirectory CLAUDE.md files per package',
      'Create separate Docusaurus config files for each subdirectory in the monorepo',
    ],
    correct: 2,
    explanation: 'The CLAUDE.md hierarchy is designed exactly for this. Root CLAUDE.md contains shared project-wide rules (git conventions, PR format, architecture principles). Subdirectory CLAUDE.md files contain technology-specific rules (React component patterns in `/frontend`, Python type hints and test structure in `/backend`). Each subdirectory file loads when Claude works with files there, alongside the root file, so keep the two from contradicting each other.',
    refs: [
      { label: 'Claude Code — store instructions and memory', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 50, domain: 3, level: 'intermediate',
    text: 'You want to package a multi-step code review workflow (run linting, check coverage, review security, summarize findings) that your team can invoke with a single command. What Claude Code feature enables this?',
    options: [
      'A CLAUDE.md entry that lists all review steps as numbered instructions',
      'A Bash alias that chains multiple separate claude commands together in a shell script',
      'A path-scoped rule in `.claude/rules/` that loads the review steps',
      'A project skill or command such as `/review-pr` that holds the workflow',
    ],
    correct: 3,
    explanation: 'A skill in `.claude/skills/` becomes a command that the whole team can run, such as `/review-pr`. Files in `.claude/commands/` still work the same way, because custom commands have been merged into skills. A path-scoped rule loads when Claude works with matching files, not when someone starts a review.',
    refs: [
      { label: 'Claude Code: skills', url: 'https://code.claude.com/docs/en/skills' },
    ],
  },
  {
    id: 51, domain: 3, level: 'intermediate',
    text: 'You want Claude Code to automatically run your linter after every file edit. Which mechanism achieves this?',
    options: [
      'Configure a hook that runs the linter command after each Write or Edit call',
      'Add a `post_edit_command` key to the project CLAUDE.md configuration file under the hooks section',
      'Use `permissionMode: "acceptEdits"` which triggers post-edit callback hooks',
      'Set up a separate file watcher in your CI/CD pipeline to catch file changes',
    ],
    correct: 0,
    explanation: 'Hooks let you run shell commands at specific points in the Claude Code agent loop. A PostToolUse hook with the matcher `Edit|Write` will automatically run your linter (or formatter, or type checker) after each file edit. The hook runs every time, without a prompt. It can\'t block an edit that has already happened, but exit code 2 sends the lint errors back to Claude.',
    refs: [
      { label: 'Claude Code: hooks guide', url: 'https://code.claude.com/docs/en/hooks-guide' },
    ],
  },
  {
    id: 52, domain: 3, level: 'intermediate',
    text: 'What is the key benefit of integrating Claude Code into a CI/CD pipeline for automated PR reviews?',
    options: [
      'It eliminates the need for human code review entirely across the engineering team',
      'Consistent automated checks on every PR without fatigue, catching bugs early',
      'It provides real-time streaming feedback to developers as they type code',
      'It replaces unit tests with AI-generated assertions for faster test cycles',
    ],
    correct: 1,
    explanation: 'CI/CD integration provides consistent, scalable code review that does not suffer from reviewer fatigue. Claude Code can run on every PR with the same thoroughness: linting, security scan, test coverage check, architecture review, documentation check. This surfaces issues earlier (cheaper to fix) and makes human reviews more focused on logic and design rather than mechanics.',
    refs: [
      { label: 'Claude Code overview', url: 'https://code.claude.com/docs/en/overview' },
    ],
  },
  {
    id: 53, domain: 3, level: 'intermediate',
    text: 'A new engineer joins the team. What is the most effective way to use CLAUDE.md to accelerate their onboarding?',
    options: [
      'Have the new engineer write their own CLAUDE.md from scratch as a team onboarding learning task',
      'Provide a curated list of documentation links for them to read independently',
      'Add a section with key architectural decisions, conventions, and common pitfalls',
      'CLAUDE.md is only for configuring Claude Code, not for developer onboarding',
    ],
    correct: 2,
    explanation: 'CLAUDE.md functions as a "tech lead in a file." It can include architectural decision rationale, naming conventions, test patterns, required build commands, common pitfalls, and links to deeper documentation. When a new engineer runs Claude Code, Claude immediately applies all these rules without the engineer needing to ask — effectively encoding institutional knowledge into the development tool.',
    refs: [
      { label: 'Claude Code — store instructions and memory', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 172, domain: 3, level: 'intermediate',
    text: 'An Agent SDK job runs unattended. It may read and search the code, and every other call that needs approval must be denied. Which setup does this?',
    options: [
      '`allowedTools: ["Read", "Glob", "Grep"]` with `permissionMode: "acceptEdits"`',
      '`allowedTools: ["Read", "Glob", "Grep"]` with `permissionMode: "bypassPermissions"`',
      '`disallowedTools: ["Read", "Glob", "Grep"]` with `permissionMode: "default"`',
      '`allowedTools: ["Read", "Glob", "Grep"]` with `permissionMode: "dontAsk"`',
    ],
    correct: 3,
    explanation: '`allowedTools` pre-approves the three read tools, and `dontAsk` denies any other call that would need approval. The list alone is not a limit: with `acceptEdits` file edits would still be approved, and with `bypassPermissions` nearly everything would. `disallowedTools` would block the very tools the job needs.',
    refs: [
      { label: 'Agent SDK: configure permissions', url: 'https://code.claude.com/docs/en/agent-sdk/permissions' },
    ],
  },

  // ADVANCED
  {
    id: 55, domain: 3, level: 'advanced',
    text: 'Your CI/CD pipeline runs Claude Code for automated PR review. After 3 weeks, you notice it is generating a high rate of false positive security warnings on legitimate patterns. What is the most effective fix?',
    options: [
      'Increase the temperature parameter to make Claude less strict',
      'Describe the known safe patterns in the project CLAUDE.md, with examples',
      'Switch to manual security review to avoid false positives',
      'Remove security checks from the automated review entirely',
    ],
    correct: 1,
    explanation: 'CLAUDE.md is the right place for project-specific security context: known-safe patterns, approved libraries with known "suspicious" API usage, exceptions to generic security rules. Including examples of both true positives and false positives in the review instructions reduces noise without removing coverage. This is the CLAUDE.md-as-context-provider pattern.',
    refs: [
      { label: 'Claude Code — store instructions and memory', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 57, domain: 3, level: 'advanced',
    text: 'A team wants to configure Claude Code so that it applies TypeScript strict mode checks, uses their internal design system components, and follows their specific accessibility standards. These rules are complex enough that they cannot be fully described in a single CLAUDE.md. What feature addresses this?',
    options: [
      'Multiple CLAUDE.md files in different subdirectories',
      'Agent Skills, each holding the detailed rules for one topic',
      'A longer global user CLAUDE.md with all rules listed',
      'A custom slash command that injects the rules into each session',
    ],
    correct: 1,
    explanation: 'Agent Skills (SKILL.md files) are designed for packaging deep, specialized knowledge that is too detailed for CLAUDE.md. An `accessibility` skill can contain full WCAG 2.1 AA criteria, code examples, common failure patterns, and testing instructions. Claude Code reads the relevant SKILL.md when the task matches the skill\'s triggers, without bloating the always-loaded CLAUDE.md.',
    refs: [
      { label: 'Claude Code: skills', url: 'https://code.claude.com/docs/en/skills' },
    ],
  },

  // EXAM READY
  {
    id: 58, domain: 3, level: 'exam',
    scenario: 'Your automated CI/CD pipeline using Claude Code generates PR feedback reports, but senior engineers complain the feedback is too generic — it ignores the team\'s specific architectural patterns and flags standard patterns as violations. The pipeline uses `permissionMode: "acceptEdits"` and a generic system prompt.',
    text: 'What is the most impactful single change?',
    options: [
      'Switch to a more powerful Claude model for better judgment',
      'Describe the team\'s patterns, exceptions and review criteria in the project CLAUDE.md',
      'Increase `max_turns` to give Claude more iterations to refine feedback',
      'Switch from automated to human-in-the-loop review for architectural checks',
    ],
    correct: 1,
    explanation: 'Generic system prompts produce generic output. A project CLAUDE.md loaded at session start provides persistent, project-specific context: the team\'s architectural patterns, approved vs. disallowed libraries, known-safe patterns that look suspicious, and specific review criteria. This is precisely what CLAUDE.md is for — context that makes Claude Code behave like a team member rather than a generic reviewer.',
    refs: [
      { label: 'Claude Code — store instructions and memory', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 59, domain: 3, level: 'exam',
    scenario: 'A developer is about to have Claude Code perform a large-scale refactoring of the authentication module — replacing the legacy session-based auth with JWT across 47 files. This is a high-stakes, partially reversible operation.',
    text: 'What should the developer do before confirming execution?',
    options: [
      'Run the refactor with `permissionMode: "acceptEdits"` for maximum automation',
      'Ask Claude Code to explain its plan in the system prompt before executing',
      'Use plan mode, and review or change the plan before approving the edits',
      'Fork the session before the refactor so the original can be resumed if needed',
    ],
    correct: 2,
    explanation: 'Large-scale, partially reversible refactoring is exactly when plan mode is the right choice. Plan mode shows the full intended sequence of changes before you approve the edits. The developer can verify the plan covers all 47 files correctly, catches any scope errors, and decides whether to approve, modify, or cancel. Running immediately with `acceptEdits` on a 47-file auth refactor without reviewing the plan first is a high-risk anti-pattern.',
    refs: [
      { label: 'Claude Code: permission modes', url: 'https://code.claude.com/docs/en/permission-modes' },
      { label: 'Official exam guide v1.2: task statement 3.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 60, domain: 3, level: 'exam',
    scenario: 'Your CI pipeline runs Claude Code without anyone watching, to generate tests for each pull request. Claude must be able to write files in `/tests`. Its file tools must not be able to change production code, even by mistake.',
    text: 'Which setup enforces this?',
    options: [
      'Tell Claude in the system prompt to write test files only and to leave production code alone',
      'Run in `acceptEdits` mode and leave Edit out of `allowedTools`, so that only Write is approved',
      'Pass `--allowedTools "Edit(/tests/**)"` and run in `dontAsk` mode, which denies other edits',
      'Pass `--allowedTools "Write"` without Edit, so that files can be created but not changed',
    ],
    correct: 2,
    explanation: 'The `Edit(/tests/**)` rule covers every built-in tool that edits files, including Write, and `dontAsk` denies any other call that would need approval. Leaving out Edit protects nothing, because Write can overwrite an existing file. `acceptEdits` approves edits anywhere in the working directory. A system prompt guides Claude but doesn\'t enforce anything.',
    refs: [
      { label: 'Claude Code: permission rules', url: 'https://code.claude.com/docs/en/permissions' },
      { label: 'Agent SDK: configure permissions', url: 'https://code.claude.com/docs/en/agent-sdk/permissions' },
    ],
  },

  // ─── DOMAIN 4 — Prompt Engineering & Structured Output ──────────────────

  // BASIC
  {
    id: 61, domain: 4, level: 'basic',
    text: 'What is the primary advantage of requesting JSON output with a defined schema over free-form text output?',
    options: [
      'Schema validation guarantees structure and enables reliable downstream parsing',
      'JSON output is always shorter and cheaper than equivalent free-form text output',
      'Claude produces higher quality content when asked to output in JSON format',
      'JSON format prevents Claude from making factual errors in the extracted data',
    ],
    correct: 0,
    explanation: 'Structured JSON output with a defined schema enables reliable programmatic processing: downstream systems can parse fields by name, validate types, and fail fast on schema violations. Free-form text requires fragile regex or NLP parsing. When combined with `strict: true`, the schema contract is guaranteed at the API level.',
    refs: [
      { label: 'Structured outputs', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs' },
    ],
  },
  {
    id: 62, domain: 4, level: 'basic',
    text: 'What is a few-shot prompt?',
    options: [
      'A prompt sent multiple times until Claude eventually produces the right answer through repetition',
      'A prompt with input-output examples that demonstrate the desired behavior pattern',
      'A prompt that limits Claude to short responses of only a few sentences each',
      'A batch of multiple prompts that are processed simultaneously in one API call',
    ],
    correct: 1,
    explanation: 'Few-shot prompting provides examples of the desired input-output pattern within the prompt. These examples act as demonstrations — they show Claude the format, style, and reasoning pattern expected. Few-shot examples are effective for establishing output format and tone but are not compliance mechanisms (they cannot guarantee behavior).',
    refs: [
      { label: 'Prompt engineering overview', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
    ],
  },
  {
    id: 63, domain: 4, level: 'basic',
    text: 'The Message Batches API offers approximately what cost reduction compared to the standard synchronous API?',
    options: [
      '10%',
      '25%',
      '50%',
      '75%',
    ],
    correct: 2,
    explanation: 'The Message Batches API offers approximately 50% cost savings compared to real-time API calls. The tradeoff is a 24-hour processing window with no SLA guarantees. This makes it suitable only for latency-tolerant, non-interactive workloads — batch classification, overnight analysis, bulk transformations.',
    refs: [
      { label: 'Message Batches API', url: 'https://platform.claude.com/docs/en/build-with-claude/batch-processing' },
    ],
  },
  {
    id: 64, domain: 4, level: 'basic',
    text: 'What is a validation retry loop in the context of structured output extraction?',
    options: [
      'A loop that automatically retries the API call three times on any error regardless of its cause',
      'A client-side retry mechanism for handling API rate limits gracefully',
      'A mechanism that validates user input before sending it to the Claude API',
      'A pattern where the model gets its validation errors and regenerates until passing',
    ],
    correct: 3,
    explanation: 'Validation retry loops are a self-healing pattern: (1) request structured output, (2) validate against schema, (3) if validation fails, send the specific error back to Claude ("Field `price` must be a number, you returned a string"), (4) Claude regenerates with that specific feedback. Without the error feedback, Claude cannot self-correct reliably.',
    refs: [
      { label: 'Structured outputs', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs' },
    ],
  },

  // INTERMEDIATE
  {
    id: 65, domain: 4, level: 'intermediate',
    text: 'You need to extract structured data from 50,000 product descriptions overnight. The downstream system ingests a batch file at 6 AM the next day. Assume the batch job is submitted with sufficient lead time for completion. Which API approach is most appropriate?',
    options: [
      'Message Batches API — 50% cost savings with a 24-hour processing window',
      'Standard synchronous API with 50 parallel threads for maximum throughput',
      'Streaming API for real-time processing with minimal per-request overhead',
      'Standard API with prompt caching for repeated schema definition prefixes',
    ],
    correct: 0,
    explanation: 'Overnight bulk processing with a next-morning deadline is the canonical Message Batches API use case: (1) latency-tolerant (deadline is tomorrow morning, not now), (2) non-interactive (no user waiting), (3) high volume (50k requests). The 50% cost savings on this volume is significant. Parallel synchronous requests would work but cost double and add infrastructure complexity.',
    refs: [
      { label: 'Message Batches API', url: 'https://platform.claude.com/docs/en/build-with-claude/batch-processing' },
    ],
  },
  {
    id: 66, domain: 4, level: 'intermediate',
    text: 'A validation retry loop is running but Claude keeps making the same schema error repeatedly across retries. What is most likely causing this?',
    options: [
      'The model needs to be replaced with a larger, more capable one for this task',
      'Error feedback is too generic — it lacks the specific field name and expected type',
      'The JSON schema is too complex for Claude to follow reliably in this context',
      'Validation retry loops are only effective for the first retry attempt per field in each extraction',
    ],
    correct: 1,
    explanation: 'For self-correction to work, the error feedback must be specific. "Validation failed" is useless. "Field `publish_date` must be ISO 8601 format (YYYY-MM-DD). You returned `March 15, 2026` — please use `2026-03-15` instead." is actionable. The more precisely the error identifies what failed and what the correct format is, the more reliably Claude self-corrects.',
    refs: [
      { label: 'Structured outputs', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs' },
    ],
  },
  {
    id: 67, domain: 4, level: 'intermediate',
    text: 'When is it NOT appropriate to use the Message Batches API?',
    options: [
      'For classifying 100,000 support tickets overnight with results by morning',
      'For generating weekly summary reports that run on Sunday each week',
      'For live user queries in a chat app that requires sub-2-second latency',
      'For bulk document analysis with results needed the next business day',
    ],
    correct: 2,
    explanation: 'The Message Batches API has a 24-hour processing window with no latency SLA. Live user queries requiring sub-2-second responses must use the synchronous API. Using Batches for live interactions would result in users waiting minutes or hours for responses. The key filter: if a real human is waiting for the answer right now, use synchronous API.',
    refs: [
      { label: 'Message Batches API', url: 'https://platform.claude.com/docs/en/build-with-claude/batch-processing' },
    ],
  },
  {
    id: 68, domain: 4, level: 'intermediate',
    text: 'You are building a document review system with a few iterations: first iteration extracts all claims, second iteration verifies each claim against sources, third iteration generates a credibility report. What architectural pattern does this represent?',
    options: [
      'A standard validation retry loop that corrects schema errors on each pass',
      'Parallel decomposition where all dimensions are analyzed simultaneously',
      'Chain-of-thought prompting applied across multiple sequential API calls',
      'Multi-pass review — separate specialized passes for each review dimension',
    ],
    correct: 3,
    explanation: 'Multi-pass review architecture dedicates each pass to a single review dimension: extract claims (no judgment, just extraction), verify claims (no extraction, just verification), report credibility (no extraction or verification, just synthesis). Each pass gets full attention on its specific task. Attempting all three in one pass causes attention dilution and lower quality on each dimension.',
    refs: [
      { label: 'Prompt engineering overview', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
    ],
  },
  {
    id: 69, domain: 4, level: 'intermediate',
    text: 'Few-shot examples are effective for which purpose, and NOT effective for which purpose?',
    options: [
      'Effective for format and style demonstration; not for guaranteeing compliance',
      'Effective for compliance enforcement; not effective for output format control',
      'Effective for preventing hallucinations; not effective for formatting output',
      'Effective for all purposes universally; no known limitations for few-shot use',
    ],
    correct: 0,
    explanation: 'Few-shot examples are excellent for demonstrating desired output format, style, and reasoning patterns — Claude reliably mimics demonstrated patterns. They are NOT compliance mechanisms: showing Claude examples of correct tool ordering does not guarantee it will always follow that order (a probabilistic influence, not deterministic enforcement). For compliance, use programmatic mechanisms.',
    refs: [
      { label: 'Prompt engineering overview', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
    ],
  },
  {
    id: 70, domain: 4, level: 'intermediate',
    text: 'What does `strict: true` on a tool definition guarantee?',
    options: [
      'Claude will always use this specific tool regardless of the conversation context or user intent',
      'Tool calls will always match the defined JSON schema — no missing or wrong fields',
      'The tool will reject invalid inputs at the MCP server level before processing',
      'Claude will validate the tool\'s output before returning results to the user',
    ],
    correct: 1,
    explanation: '`strict: true` enables Structured Outputs for tool use, guaranteeing that every tool call Claude generates adheres exactly to the defined input schema. This eliminates runtime errors caused by Claude passing `null` for a required field or a string where an integer is expected. It is a pre-call guarantee, not a post-call validation.',
    refs: [
      { label: 'Tool use — structured outputs mode', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
    ],
  },

  // ADVANCED
  {
    id: 71, domain: 4, level: 'advanced',
    text: 'A structured data extraction pipeline processes legal contracts. 15% of contracts use non-standard date formats that cause schema validation failures. The retry loop sends back "Invalid date format." How should the retry prompt be improved?',
    options: [
      'Increase max_retries from 3 to 10',
      'Remove the date field from the schema and process dates separately',
      'Name the failed field, the value returned, and the expected format',
      'Switch to a few-shot approach with date format examples in the initial prompt',
    ],
    correct: 2,
    explanation: 'The retry should be specific, for example: "Field `contract_date` requires ISO 8601 (YYYY-MM-DD). You returned `15th March 2026`." Claude then knows which value to fix and how. More retries with the same vague message mostly repeat the mistake.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 4.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 72, domain: 4, level: 'advanced',
    text: 'You are designing a prompt for a CI code review tool that must provide actionable, specific feedback and minimize false positives. Which prompt engineering technique is MOST important?',
    options: [
      'Chain-of-thought: ask Claude to reason step by step',
      'Few-shot: show real problems next to typical false positives',
      'Higher temperature: generate more diverse feedback',
      'Longer prompts: include all possible coding standards in the system prompt',
    ],
    correct: 1,
    explanation: 'Examples show Claude where your team draws the line: a real problem ("Line 47: `user_input` goes into an SQL query without a parameter") next to safe code that was wrongly flagged in the past. It can then judge new cases in the same way. A longer list of standards doesn\'t show that line, and reasoning steps alone don\'t tell Claude what your team accepts.',
    refs: [
      { label: 'Prompting best practices', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
      { label: 'Official exam guide v1.2: task statement 4.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 73, domain: 4, level: 'advanced',
    text: 'A batch job uses the Message Batches API to process 10,000 support ticket classifications. The job starts at 11 PM and the results would be useful by 9 AM, but a later delivery is acceptable. Should you use the Batches API?',
    options: [
      'Yes, because most batches finish within hours, but one can take up to 24 hours',
      'No, because the Batches API is only meant for jobs that run over several days',
      'Yes, because the Batches API guarantees that results arrive within 9 hours',
      'No, because the Batches API is limited to 1,000 requests in each batch',
    ],
    correct: 0,
    explanation: 'Most batches finish within an hour, but the only limit is 24 hours, so a 9 AM delivery is likely and not guaranteed. That is fine here, because a late result is acceptable. With a hard deadline at 9 AM, the synchronous API would be the safer choice.',
    refs: [
      { label: 'Message Batches API', url: 'https://platform.claude.com/docs/en/build-with-claude/batch-processing' },
    ],
  },
  {
    id: 74, domain: 4, level: 'advanced',
    text: 'A content moderation pipeline classifies 1 million items per day. Structured outputs are on, but 3% of the results fail the business-rule checks on the first pass. The retry loop fixes 97% of those failures. What does the design still have to deal with?',
    options: [
      'A 3% initial failure rate is too high, so the schema must be simplified first',
      'The cost and delay of the retries, and a route for the items that still fail',
      'Validation retry loops, because they cannot be combined with structured outputs',
      'Nothing more, because the 0.09% that still fail can be ignored at this scale',
    ],
    correct: 1,
    explanation: '3% of 1 million is 30,000 extra calls a day, so their cost and delay belong in the budget and the SLA. About 900 items still fail each day, so they need a route such as human review and can\'t be ignored. Structured outputs enforce the shape of a result, not your business rules, so a simpler schema doesn\'t help with those.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 4.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
      { label: 'Official exam guide v1.2: task statement 5.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // EXAM READY
  {
    id: 75, domain: 4, level: 'exam',
    scenario: 'Your extraction system processes invoices and must populate 8 mandatory fields. On the first pass, 18% of invoices fail validation — mostly because `currency_code` is returned as "US Dollars" instead of the ISO 4217 code "USD". After implementing a retry loop, failures drop to 2%. The remaining 2% have ambiguous or missing currency information in the source document.',
    text: 'How should you handle the persistent 2%?',
    options: [
      'Run them through three more retry passes until they succeed',
      'Use a default currency code of "USD" for all remaining failures',
      'Flag them for human review, and send them to a manual queue',
      'Drop them from the pipeline to maintain data quality',
    ],
    correct: 2,
    explanation: 'When repeated retry passes still fail, the underlying issue is ambiguous source data — no amount of retrying will produce a reliable answer. The correct architectural pattern is graceful degradation: set `requires_human_review: true` and `confidence: "low"`, route to a manual review queue, and process the remaining 98% automatically. This maximizes automation while maintaining data quality for the edge cases that genuinely need human judgment.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 4.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
      { label: 'Official exam guide v1.2: task statement 5.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 76, domain: 4, level: 'exam',
    scenario: 'Your CI pipeline generates code review comments using Claude. Developers complain that 40% of security-related comments are false positives about their use of `eval()` in a controlled, sandboxed context. The security team has approved `eval()` in the `/sandbox` directory, but only in its wiki, which the pipeline doesn\'t read.',
    text: 'What is the most targeted fix?',
    options: [
      'Remove all security checks from the automated review',
      'Add a post-processing filter that removes any comment mentioning `eval()`',
      'State in CLAUDE.md that `eval()` in `/sandbox` is approved and should not be flagged',
      'Increase the review model\'s temperature to reduce repeated patterns',
    ],
    correct: 2,
    explanation: 'This is a targeted CLAUDE.md context injection. The false positives are caused by Claude lacking project-specific knowledge that `eval()` in `/sandbox` is approved. Adding this specific exception to CLAUDE.md tells Claude exactly which pattern to exempt and why — without removing eval() coverage elsewhere. Removing all security checks or adding blanket filters are over-corrections that reduce security coverage across the codebase.',
    refs: [
      { label: 'Claude Code — store instructions and memory', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 77, domain: 4, level: 'exam',
    scenario: 'You need to build a contract analysis pipeline that extracts 15 fields from legal documents including parties, dates, payment terms, termination clauses, and governing law. Some documents are 80+ pages.',
    text: 'What is the most reliable architecture?',
    options: [
      'Send the entire 80-page document in one API call with all 15 fields in the schema',
      'Use several passes, each with a focused schema and the relevant sections',
      'Use a larger context window model and extract all 15 fields simultaneously',
      'Chain 15 separate API calls, one per field',
    ],
    correct: 1,
    explanation: 'With a long document in one call, details in the middle are easily missed. Several passes reduce that risk. Each pass focuses on a subset of related fields and the relevant document sections (e.g., pass 1 only reads the header and signature blocks; pass 2 reads the payment section). This prevents attention dilution, reduces the extraction schema complexity per pass, and allows each pass to use the most relevant document context. One call per field repeats the document 15 times and separates fields that belong together.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
      { label: 'Official exam guide v1.2: task statement 1.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 78, domain: 4, level: 'exam',
    scenario: 'A shop classifies product listings with one prompt, and most listings are long and complete. The pipeline achieves 94% accuracy on well-formatted product listings but drops to 71% on short, abbreviated listings (e.g., "16GB DDR5 3200MHz" instead of "Kingston 16GB DDR5 RAM Module 3200MHz CL16").',
    text: 'How should you address this?',
    options: [
      'Filter out short listings and process them manually',
      'Use a higher temperature for short listings to generate more diverse outputs',
      'Add examples of abbreviated listings that show how to resolve them',
      'Use a larger model for all listings to improve overall accuracy',
    ],
    correct: 2,
    explanation: 'Few-shot examples are ideally suited for demonstrating how to handle the specific failure mode: abbreviated input. By showing Claude several examples of abbreviated listings and the reasoning used to classify them ("DDR5 3200MHz → RAM category, 3200MHz is the speed → subcategory: Memory"), you teach the pattern without modifying the schema. This is targeted prompt engineering for a specific input distribution.',
    refs: [
      { label: 'Prompting best practices', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
      { label: 'Official exam guide v1.2: task statement 4.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // ─── DOMAIN 5 — Context Management & Reliability ─────────────────────────

  // BASIC
  {
    id: 79, domain: 5, level: 'basic',
    text: 'What is attention dilution and when does it occur?',
    options: [
      'When Claude processes too many requests simultaneously and latency increases',
      'When the prompt is too vague and Claude spreads attention across irrelevant topics',
      'When middle content in a very long context receives less reliable model attention',
      'When the context window is completely full and model responses get truncated',
    ],
    correct: 2,
    explanation: 'Attention dilution is the tendency for transformer models to give less reliable attention to content in the middle of very long contexts ("lost in the middle" problem). Content at the beginning and end of the context receives more reliable attention. The solution is to avoid stuffing too much into a single context — use per-section passes instead.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },
  {
    id: 80, domain: 5, level: 'basic',
    text: 'Why is self-reported LLM confidence a poor signal for escalation routing?',
    options: [
      'The API does not expose a confidence score parameter for routing decisions',
      'Confidence scores are only available when using chain-of-thought prompting',
      'Self-reported confidence is reliable but too slow to compute for real-time use',
      'LLMs are poorly calibrated — often highly confident on exactly wrong answers',
    ],
    correct: 3,
    explanation: 'LLM confidence calibration is poor, particularly for hard cases. Models often express high confidence on questions they answer incorrectly — the specific situations where escalation matters most. Escalation routing must use programmatic signals: missing required data fields, explicit error returns, policy threshold violations, or structured uncertainty flags — not Claude\'s self-assessment.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },
  {
    id: 81, domain: 5, level: 'basic',
    text: 'When should you use prompt caching for cost optimization?',
    options: [
      'When the same prefix (system prompt, examples, document) is reused across calls',
      'For any API call to reduce costs regardless of the prompt content or structure being repeated',
      'When the user asks the same question multiple times in a single conversation',
      'When the response is expected to be very long and consume many output tokens',
    ],
    correct: 0,
    explanation: 'Prompt caching stores the KV cache of a prompt prefix. Subsequent calls that share the same prefix pay the cache read price instead of re-processing those tokens. Maximum benefit comes from large, stable prefixes — a long system prompt, a big document, or a large set of few-shot examples that are reused across many requests.',
    refs: [
      { label: 'Prompt caching', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching' },
    ],
  },

  // INTERMEDIATE
  {
    id: 82, domain: 5, level: 'intermediate',
    text: 'A document analysis agent is processing a 200-page report and consistently misses details from pages 80–140. What is the root cause and fix?',
    options: [
      'Context window exceeded — switch to a model with a larger context window size',
      'Attention dilution on middle content — split into per-section passes with integration',
      'Document contains tables Claude cannot parse correctly — convert all tables to plain text format first',
      'Pages 80-140 are less relevant — use retrieval to focus on important sections',
    ],
    correct: 1,
    explanation: 'The "missing middle" symptom is a classic attention dilution pattern. The fix is per-section passes: chunk the 200-page report into logical sections, process each section with full attention (the entire context is that one section), then run a separate synthesis pass over all section summaries. A larger context window does not fix attention dilution — it just moves the diluted zone further in.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },
  {
    id: 83, domain: 5, level: 'intermediate',
    text: 'A customer support agent is routing all complex, multi-step issues to human agents based on Claude\'s self-reported uncertainty: "I\'m not 100% confident about the billing policy here." 40% of these escalations turn out to be cases Claude could have resolved. What escalation signal should replace self-reported confidence?',
    options: [
      'Add a second AI model to verify and validate Claude\'s confidence assessment',
      'Increase Claude\'s temperature parameter to reduce hedging uncertainty expressions in responses',
      'Use programmatic signals: missing data fields, policy violations, error thresholds',
      'Add "Be more confident in your assessments" to the agent\'s system prompt text',
    ],
    correct: 2,
    explanation: 'Programmatic escalation signals are reliable; self-reported confidence is not. Examples: (1) `get_customer` returned no policy tier → escalate because policy lookup is required. (2) Refund amount > $500 → escalate per policy. (3) Tool error count > 3 in this session → escalate. These conditions are objective, deterministic, and not subject to the model\'s calibration errors.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },
  {
    id: 84, domain: 5, level: 'intermediate',
    text: 'A multi-turn conversation agent is losing context from early in long conversations — users have to repeat context they provided 20+ turns ago. What strategy best addresses this?',
    options: [
      'Increase the context window to fit more conversation turns in total',
      'Delete old turns automatically when the context is nearly full',
      'Ask users to restate their full context every 10 turns as a manual conversation refresh mechanism',
      'Implement rolling summaries that compress earlier turns into structured context',
    ],
    correct: 3,
    explanation: 'Rolling summaries (also called context compression or memory summarization) maintain the most important information from earlier conversation turns in a compact form. Instead of dropping or truncating old turns, the agent periodically summarizes them ("User is researching competitor pricing for their enterprise software pitch to FinanceCo") and injects that summary as persistent context. This preserves semantic continuity without consuming the full context window.',
    refs: [
      { label: 'Claude Code — memory and context', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 85, domain: 5, level: 'intermediate',
    text: 'Information provenance in a multi-agent pipeline refers to:',
    options: [
      'Tracking which source (URL, document, record) each piece of information came from',
      'The geographic location of the API servers processing the pipeline request for data residency compliance',
      'The sequential order in which agents processed information in the pipeline',
      'Legal provenance — ensuring AI content is not used in violation of any TOS',
    ],
    correct: 0,
    explanation: 'Information provenance is the ability to trace any claim in a synthesized output back to its original source. In a research pipeline, this means the synthesis output can identify which document, URL, or database record each fact came from. This enables fact-checking, transparency, and the ability to invalidate specific claims if a source is found to be unreliable.',
    refs: [
      { label: 'Building agents with the Claude Agent SDK', url: 'https://code.claude.com/docs/en/agent-sdk/overview' },
    ],
  },

  // ADVANCED
  {
    id: 86, domain: 5, level: 'advanced',
    text: 'A research pipeline processes 50-page documents. The team proposes switching to a model with a 1M token context window to process each document in one call, eliminating the per-section chunking. What is wrong with this reasoning?',
    options: [
      'Models with a 1M window are more expensive, making the pipeline cost-prohibitive',
      'A larger window doesn\'t make attention even, so details can still be missed',
      'Models with a 1M window are slower and would violate the pipeline\'s latency SLA',
      'Nothing: a 1M window would eliminate the need for chunking',
    ],
    correct: 1,
    explanation: 'A larger window holds more text, but it doesn\'t help Claude find every detail in it. Accuracy and recall go down as the context grows, and details in the middle of long inputs are the easiest to miss. Focused passes over each section, followed by one that combines the results, are more reliable.',
    refs: [
      { label: 'Context windows', url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows' },
      { label: 'Official exam guide v1.2: task statement 5.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 87, domain: 5, level: 'advanced',
    text: 'A medical triage agent routes patient cases to either a nurse or a specialist based on its confidence assessment. Engineering review finds that 8% of high-confidence specialist referrals were cases the nurse could have handled, and 3% of high-confidence nurse referrals needed a specialist. How should the routing architecture be redesigned?',
    options: [
      'Lower the confidence threshold for specialist referral to be more conservative',
      'Route by clear rules on extracted data, such as symptoms and vital signs',
      'Add a second Claude model to validate routing decisions',
      'Increase temperature to generate more routing decision diversity',
    ],
    correct: 1,
    explanation: 'Medical routing based on LLM confidence is a safety risk. The correct architecture uses objective, clinically-defined routing rules derived from structured data extraction. Invented examples: "fever > 39.5°C → specialist flag," "chest pain with shortness of breath → specialist flag," "medication interaction detected → specialist flag." These rules are encoded in the extraction schema and routing logic — not in Claude\'s self-assessment. The extracted structured data drives the decision.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 88, domain: 5, level: 'advanced',
    text: 'A coordinator agent receives partial results from a failed subagent: web search returned 3 sources before a timeout, document analysis completed successfully, synthesis was not attempted. How should the coordinator proceed?',
    options: [
      'Discard all results and re-run the entire pipeline',
      'Continue with the document analysis only, and discard the three web sources',
      'Continue if the results are good enough; otherwise repeat only the web search',
      'Ask the user whether to proceed with partial results',
    ],
    correct: 2,
    explanation: 'Intelligent partial result handling is a coordinator skill. The coordinator should evaluate: are the partial results (3 web sources + full document analysis) sufficient for the required quality? If yes, proceed — no need to re-run anything. If no, targeted re-delegation to only the failed component (web search) is more efficient than full pipeline re-runs. Discarding all results wastes the successful document analysis, and dropping the three web sources wastes usable evidence.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.3', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 89, domain: 5, level: 'advanced',
    text: 'Your system uses prompt caching for a 50,000-token system prompt that all requests share. After a release, the cache hit rate drops to almost zero, although the prompt has the same length and model. What is the most likely cause?',
    options: [
      'The prompt is too long, so the cache can no longer store all of it',
      'The prompt now starts with a timestamp that differs in each request',
      'The number of users has gone up, so they compete for the same cache',
      'The answers have become longer, so there is less room for the cache',
    ],
    correct: 1,
    explanation: 'A cached prefix must match exactly. A timestamp at the start changes the prefix with each request, so nothing after it can be reused. Put content that changes after the part that is cached.',
    refs: [
      { label: 'Prompt caching', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching' },
    ],
  },

  // EXAM READY
  {
    id: 90, domain: 5, level: 'exam',
    scenario: 'Your support agent handles 10,000 tickets per day. Analysis shows 12% are escalated to human agents. Post-escalation review finds: 60% of escalations were based on Claude\'s "I\'m not fully confident" output, and 40% of those did not actually need human handling. Engineering is asked to reduce unnecessary escalations without increasing missed escalations.',
    text: 'What is the correct architectural change?',
    options: [
      'Fine-tune the model with examples of correctly handled complex cases',
      'Remove escalation entirely and let the model always attempt resolution',
      'Escalate on defined triggers, such as refund size or repeated tool failures',
      'Add a second call to Claude asking it to reconsider its confidence assessment',
    ],
    correct: 2,
    explanation: 'Self-reported confidence says little about how hard a case is, and asking Claude to reconsider only gives another self-report. Defined triggers can be tested: a customer who asks for a person, a gap in the policy, a refund above a limit, or no progress. Without any escalation, the cases that do need a person would be missed.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 91, domain: 5, level: 'exam',
    scenario: 'Your research coordinator is producing synthesis reports, but the sources in the final report cannot be traced back to specific documents — the synthesis subagent merged everything into unsourced paragraphs. You are now asked to add citation tracking.',
    text: 'What change makes this possible?',
    options: [
      'Ask the synthesis subagent to "add citations where possible"',
      'Pass each finding with its source, and require a citation for each claim',
      'Add a post-synthesis citation extraction step that parses the report for URLs',
      'Store all source documents in a shared database that the synthesis subagent queries',
    ],
    correct: 1,
    explanation: 'Citation tracking must be architected upstream, not retrofitted downstream. The coordinator must pass structured context (source ID → document title + URL + page) to the synthesis subagent, and the synthesis schema must include a `citations` field (array of source IDs) alongside each claim. The synthesis subagent can only attribute claims to sources if it received source metadata. Post-hoc citation extraction from unstructured prose is fragile and will miss many citations.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 92, domain: 5, level: 'exam',
    scenario: 'Your legal document extraction system processes 500 contracts per hour. The pipeline has 99.1% availability but experiences occasional cascading failures when a malformed document causes the extraction model to generate a response that crashes the JSON parser, which in turn drops the next 30 documents in the queue.',
    text: 'How should the pipeline be redesigned for resilience?',
    options: [
      'Add input validation to reject malformed documents before processing',
      'Isolate each document, so that one failure is logged and the queue continues',
      'Process documents sequentially instead of in parallel to prevent cascade effects',
      'Increase the retry count from 3 to 10 for all documents',
    ],
    correct: 1,
    explanation: 'Handle errors for each document: log or set aside the one that fails, and continue with the next. Validating the input helps, but a document that passes can still lead to output that breaks the parser. Working in sequence doesn\'t stop one crash from ending the queue, and more retries repeat the same crash.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.3', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 93, domain: 5, level: 'exam',
    scenario: 'A developer is using Claude Code for a multi-day migration project. After working for 3 days, they discover that a fundamental assumption in the migration approach is wrong, requiring a significantly different strategy. The current session has 200+ turns of context.',
    text: 'What is the best way to proceed?',
    options: [
      'Continue in the current session and add a note about the wrong assumption',
      'Use `--resume` to jump back to the point before the wrong assumption was made',
      'Start a new session with a summary of the findings and the corrected strategy',
      'Fork the current session to preserve the old approach while trying the new one',
    ],
    correct: 2,
    explanation: 'When a fundamental assumption is invalidated, the prior 200 turns of context based on the wrong assumption become actively misleading. Resuming or continuing in that context means Claude will reason from stale, incorrect premises. A fork copies the whole history, so the wrong assumption comes with it. A new session with a structured summary that explicitly states the corrected understanding prevents stale reasoning. The summary should capture everything learned that is still valid, plus the corrected approach — a "clean start with memory" rather than a full restart.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.7', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // ─── ADDITIONAL CROSS-DOMAIN & SCENARIO QUESTIONS ────────────────────────

  {
    id: 94, domain: 1, level: 'advanced',
    text: 'A customer support agent processes a refund request. The `process_refund` tool is called before `get_customer` has been invoked. Which root cause and fix apply?',
    options: [
      'Claude misunderstood the system prompt order; rewrite it with numbered steps',
      'A prerequisite check is missing; block refunds until the customer is verified',
      'The tools should be merged into a single `process_refund_with_lookup` tool',
      'The agent should ask the user to confirm the customer ID before proceeding',
    ],
    correct: 1,
    explanation: 'This is the canonical prerequisite enforcement problem. The gate must be programmatic: before `process_refund` executes, the hook checks whether a verified customer ID exists in session state from a completed `get_customer` call. If not, the hook blocks the call and redirects to identity verification. Prompt-based ordering is insufficient for financial operations.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 95, domain: 3, level: 'advanced',
    text: 'A company gives Claude Code to 500 developers. Its security team wants to block Claude\'s file tools from reading credential files, whatever a developer or project configures. Where does this rule belong?',
    options: [
      'In a `~/.claude/CLAUDE.md` file that is installed on every developer\'s machine',
      'In the "Security rules" section of the CLAUDE.md at the root of each project',
      'In the managed settings that the organization deploys, as `Read` deny rules',
      'In the `.claude/settings.json` of each project, as a list of allowed paths',
    ],
    correct: 2,
    explanation: 'Managed settings sit above user, project and command line settings, so they are the place for a rule that must hold for everyone. Project settings only cover projects that include them, and an allow list only pre-approves. CLAUDE.md is guidance, not enforcement. `Read` deny rules cover Claude\'s file tools but not every shell command, so add sandboxing to cover those too.',
    refs: [
      { label: 'Claude Code: managed settings', url: 'https://code.claude.com/docs/en/managed-settings' },
      { label: 'Claude Code: permission rules', url: 'https://code.claude.com/docs/en/permissions' },
    ],
  },
  {
    id: 96, domain: 2, level: 'exam',
    scenario: 'The support agent calls the `lookup_order` tool and receives: `{"isError": false, "content": [], "message": "No orders found for customer ID 48291"}`. It then calls `lookup_order` again three more times with the same customer ID.',
    text: 'What is wrong with the agent\'s behavior and what caused it?',
    options: [
      'The agent is retrying correctly — transient errors should be retried',
      'The agent treats a valid empty result as an error, and should accept it as "no orders"',
      'The `lookup_order` tool should have returned `isError: true` to prevent this confusion',
      'The agent needs better retry logic with exponential back-off',
    ],
    correct: 1,
    explanation: 'The tool returned `isError: false` with an empty array — this is correct behavior for "no records found." The agent erroneously interpreted this as a failure and retried. The root cause is missing downstream logic to distinguish empty results (success, no data) from errors (failure, try again). This is the critical `isError: false + empty content` vs `isError: true` distinction.',
    refs: [
      { label: 'MCP specification: tools', url: 'https://modelcontextprotocol.io/specification/latest/server/tools' },
      { label: 'Official exam guide v1.2: task statement 2.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 97, domain: 4, level: 'exam',
    scenario: 'You are extracting data from insurance claims forms. The schema requires a `claim_type` field with enum values: `["medical", "dental", "vision", "mental_health", "pharmacy"]`. Validation shows Claude is occasionally returning `"Mental Health"` (capitalized, with space) instead of `"mental_health"`.',
    text: 'Which two changes together guarantee this never happens?',
    options: [
      'Add "use lowercase with underscores" to the prompt and add a few-shot example of the correct enum value',
      'List the allowed values as an enum in the schema, and set `strict: true` on the tool',
      'Add a post-processing step that normalizes strings to the expected enum format',
      'Use a different model that has better enum adherence',
    ],
    correct: 1,
    explanation: 'The enum tells Claude which values exist, and `strict: true` makes the tool input match the schema, so "Mental Health" can\'t appear in a completed tool call. Still check the stop reason: a refusal or the token limit can end a response early. Examples in the prompt help, but they don\'t guarantee anything.',
    refs: [
      { label: 'Tool use — structured outputs mode', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
      { label: 'Structured outputs', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs' },
    ],
  },
  {
    id: 98, domain: 5, level: 'exam',
    scenario: 'You want to use Claude Code to refactor a monolithic authentication service into microservices. This is a week-long project. You plan a session architecture: Day 1 explores the codebase, Day 2-3 designs the new architecture, Day 4-5 implements.',
    text: 'How should sessions be managed across this project?',
    options: [
      'Use one long-running session for the entire week, to keep as much context as possible',
      'Start a completely new session each day to avoid stale context',
      'Resume a named session within a phase, and start fresh with a summary for the next phase',
      'Fork the session at the start of each day to preserve rollback capability',
    ],
    correct: 2,
    explanation: 'Named session resumption within a phase preserves the context of ongoing work (exploration findings, design decisions). Phase transitions warrant new sessions with structured summaries: the implementation session starts with "Architecture decisions from design phase: [list]" rather than carrying all the exploratory dead-ends and discarded design options from days 1-3. This keeps each phase focused. A new session every day would cut a phase in half and lose context that is still useful.',
    refs: [
      { label: 'Claude Code: sessions', url: 'https://code.claude.com/docs/en/sessions' },
      { label: 'Official exam guide v1.2: task statement 1.7', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 100, domain: 2, level: 'advanced',
    text: 'An MCP server exposes 3 tools: `search_knowledge_base`, `search_web`, and `search_database`. All three have the description: "Searches for information." A system prompt says "Search for relevant information before answering." What two changes are needed?',
    options: [
      'Rename the tools without the word "search", and update the system prompt to match them',
      'Rewrite the three descriptions, and explain in the prompt which queries suit which tool',
      'Merge all three into a single `search` tool with a `source` parameter',
      'Add few-shot examples with the right tool for each query, and shorten the descriptions',
    ],
    correct: 1,
    explanation: 'Two changes needed: (1) Descriptions must differentiate: `search_knowledge_base` — "search internal company documentation; use when the question is about company policies, products, or procedures; input: keyword query; output: internal doc excerpts with IDs"; `search_web` — "search public internet; use for current events, external facts, recent information"; `search_database` — "query structured customer/transaction data; use when needing specific records by ID or date range." (2) System prompt should map task types to appropriate tools to reinforce the descriptions.',
    refs: [
      { label: 'Define tools', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
      { label: 'Official exam guide v1.2: task statement 2.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // ── New intermediate / advanced questions per task statement ─────────────

  {
    id: 114, domain: 1, level: 'advanced',
    text: 'A coordinator agent needs to gather data from three independent sources (web, database, document store) before synthesizing a final answer. Currently it spawns each subagent in a separate turn — web search, then wait, then database, then wait, then document store, then wait — taking ~90 seconds total. How should you modify the coordinator to reduce latency?',
    options: [
      'Use fork_session so each subagent runs in its own isolated session',
      'Emit all three Task tool calls in a single coordinator response; they will execute in parallel',
      'Configure the coordinator\'s max_tokens higher so it can process all three in one reasoning pass',
      'Chain the subagents so each passes its results directly to the next without returning to the coordinator',
    ],
    correct: 1,
    explanation: 'Multiple Task tool calls emitted in a single coordinator response execute in parallel — this is the designed mechanism for concurrent subagent execution. By returning all three Task calls at once (instead of one per turn), all three subagents start simultaneously. Total latency becomes max(web, database, docs) rather than sum. Fork_session is for exploring divergent approaches from a shared baseline, not for parallelism. Max_tokens controls output length, not execution model. Chaining subagents destroys parallelism by creating sequential dependencies.',
    refs: [
      { label: 'Agent SDK: subagents', url: 'https://code.claude.com/docs/en/agent-sdk/subagents' },
      { label: 'Official exam guide v1.2: task statement 1.3', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 115, domain: 1, level: 'intermediate',
    text: 'Your agent integrates with three MCP tools from different vendors. Tool A returns dates as Unix timestamps, Tool B returns ISO 8601 strings, and Tool C returns dates as "DD/MM/YYYY". The agent frequently miscomputes date differences when comparing results across tools. What is the cleanest architectural fix?',
    options: [
      'Add a date normalization instruction to the system prompt telling the agent to convert all formats',
      'Add few-shot examples showing correct date parsing for each tool\'s format',
      'Implement a PostToolUse hook that normalizes all date fields to one format',
      'Wrap each MCP tool call in a helper function that normalizes the response',
    ],
    correct: 2,
    explanation: 'A PostToolUse hook intercepts tool results after execution but before the model processes them — exactly the right place for deterministic data normalization. All three date formats become one consistent format transparently, without requiring prompt changes or wrapper complexity. System prompt instructions are probabilistic and won\'t reliably fix parsing of structured data. Few-shot examples teach the model to handle variation rather than eliminating the variation itself. Wrapper functions would work but require modifying every tool call site individually; a single hook is more maintainable.',
    refs: [
      { label: 'Agent SDK hooks', url: 'https://code.claude.com/docs/en/agent-sdk/hooks' },
    ],
  },
  {
    id: 116, domain: 1, level: 'advanced',
    text: 'You are choosing a decomposition strategy for two workflows: (A) a code review that must check security, performance, and style for each file in a PR; (B) an investigation into why production errors spiked — the cause is unknown and each finding may redirect the investigation. Which strategy fits each?',
    options: [
      'Dynamic decomposition for both: uncertainty always favors adaptive plans',
      'Prompt chaining for A, dynamic decomposition for B',
      'Prompt chaining for both: structured steps produce more consistent output',
      'Dynamic decomposition for A, prompt chaining for B',
    ],
    correct: 1,
    explanation: 'Code review has a predictable multi-aspect structure: the same three checks apply to every file, making prompt chaining (fixed sequential passes) ideal. Error investigation is open-ended: what you find in step one determines what to look at in step two. Dynamic decomposition — generating subtasks based on intermediate findings — is the right fit. Applying dynamic decomposition to the code review wastes overhead for no gain; applying prompt chaining to the investigation would miss the adaptive branching the task requires.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 117, domain: 1, level: 'intermediate',
    text: 'A developer spent three hours analyzing a legacy codebase yesterday. Today they want to explore two different refactoring approaches starting from the same analysis baseline — without the approaches polluting each other. Which session management feature should they use?',
    options: [
      '--resume with yesterday\'s session name to continue from where they left off',
      'Start two new sessions with the same system prompt and re-analyze each time',
      '/compact to reduce yesterday\'s session to a summary, then branch from there',
      'fork_session to create two independent branches from the shared baseline',
    ],
    correct: 3,
    explanation: 'fork_session creates independent branches from an existing session\'s state — both branches share the analysis baseline but diverge independently from that point. Changes in branch A don\'t affect branch B. This is precisely the "explore two approaches from a common baseline" use case. --resume would continue the single prior session, not create branches. Starting new sessions requires expensive re-analysis. /compact reduces context but doesn\'t create forks.',
    refs: [
      { label: 'Session management', url: 'https://code.claude.com/docs/en/sessions' },
    ],
  },
  {
    id: 118, domain: 1, level: 'advanced',
    text: 'An agent has a named session from last week that contains extensive tool results from analyzing a codebase. Since then, 15 files have been modified and 3 new modules added. A developer wants to continue the investigation. What is the recommended approach?',
    options: [
      'Resume the old session with --resume; the model will detect changes automatically',
      'Resume the old session, and trust its earlier results unless a test fails',
      'Start a new session with a short summary of the earlier findings, and re-read the code',
      'Resume the old session and run /compact first to condense the stale tool results',
    ],
    correct: 2,
    explanation: 'Many files have changed, so the old tool results no longer match the code. A new session with a summary keeps the conclusions without the stale details. Claude doesn\'t notice changed files by itself, and /compact would only condense outdated results. After a small change, resuming and naming the changed files is a good choice too.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.7', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 119, domain: 2, level: 'basic',
    text: 'Your team wants to share a GitHub MCP server configuration so all developers have access to it when they clone the repository. Where should you configure this MCP server?',
    options: [
      'In the project\'s .mcp.json file, committed to version control for the team',
      'In ~/.claude.json on each developer\'s machine for personal MCP server configuration',
      'In the root CLAUDE.md file as a structured MCP configuration code block',
      'In a .env file at the project root with MCP_SERVER_URL variables defined',
    ],
    correct: 0,
    explanation:
      'Project-level MCP server configuration belongs in .mcp.json at the project root. This file is committed to version control and automatically available to all team members when they clone or pull the repository. ~/.claude.json is for personal or experimental MCP servers that should not be shared with the team. CLAUDE.md is for instructions and context, not server configuration. A .env file doesn\'t configure MCP servers.',
    refs: [
      { label: 'MCP server configuration', url: 'https://code.claude.com/docs/en/mcp' },
    ],
  },
  {
    id: 120, domain: 2, level: 'intermediate',
    text: 'You are configuring a GitHub MCP server in your project\'s .mcp.json. The server requires a personal access token. A teammate suggests hardcoding the token directly in the JSON file since it\'s an internal repo. What is the correct approach?',
    options: [
      'Hardcode the token — internal repos don\'t need the same security standards',
      'Use ${GITHUB_TOKEN} env var expansion in .mcp.json; each dev sets it locally',
      'Store the token in CLAUDE.md under a dedicated secrets configuration section',
      'Create a .mcp.local.json file with the token and add it to the .gitignore',
    ],
    correct: 1,
    explanation: '.mcp.json supports environment variable expansion using ${VAR_NAME} syntax. This allows the shared configuration file to be committed safely without containing credentials — each developer sets the actual token value in their shell environment (e.g., ~/.zshrc or a local .env). Hardcoding tokens is a security anti-pattern even in internal repos — tokens get leaked through git history, screenshots, and team changes. CLAUDE.md is not a secrets store. A .mcp.local.json approach isn\'t a supported pattern.',
    refs: [
      { label: 'MCP server configuration', url: 'https://code.claude.com/docs/en/mcp' },
    ],
  },
  {
    id: 121, domain: 2, level: 'basic',
    text: 'A developer needs to find all files in a repository that have the extension .test.tsx. Which built-in tool should they use?',
    options: [
      'Grep with the pattern "\.test\.tsx$" to search for matching filenames',
      'Read with a directory path argument to recursively list all contents',
      'Glob with the pattern "**/*.test.tsx" to match files by extension',
      'Bash with the find command to locate files matching the extension',
    ],
    correct: 2,
    explanation:
      'Glob is the built-in tool for finding files by name or extension patterns. The pattern **/*.test.tsx matches all files ending in .test.tsx anywhere in the directory tree. Grep searches file contents, not file names — it would need the -l flag and wouldn\'t efficiently match by extension. Read operates on individual files or directories but doesn\'t support recursive pattern matching. Bash with find works but bypasses the purpose-built Glob tool.',
    refs: [
      { label: 'Built-in tools reference', url: 'https://code.claude.com/docs/en/tools-reference' },
    ],
  },
  {
    id: 123, domain: 3, level: 'basic',
    text: 'A new developer on your team reports that Claude Code is not applying the team\'s coding standards — it\'s ignoring the conventions defined in CLAUDE.md. You discover the team lead put all conventions in ~/.claude/CLAUDE.md on their own machine. What is wrong?',
    options: [
      'User-level CLAUDE.md is personal and not shared; team conventions need project-level CLAUDE.md',
      'CLAUDE.md files must be placed in the src/ directory under the project root, not the user home directory at all',
      'The team lead needs to run "claude sync" to push their CLAUDE.md to all team members',
      'CLAUDE.md only works when placed in the .claude/ subdirectory, not in the project root',
    ],
    correct: 0,
    explanation:
      'The CLAUDE.md configuration hierarchy has three levels: user-level (~/.claude/CLAUDE.md), project-level (root CLAUDE.md or .claude/CLAUDE.md), and directory-level (subdirectory CLAUDE.md files). User-level settings exist only on the developer\'s own machine and are never version-controlled. For team-wide standards to apply to all developers, they must be in the project-level CLAUDE.md, which is committed to the repository.',
    refs: [
      { label: 'CLAUDE.md configuration hierarchy', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 124, domain: 3, level: 'intermediate',
    text: 'A monorepo has three packages: frontend (React), backend (Node.js), and infrastructure (Terraform). Each package has its own maintainer and separate coding standards documents. The root CLAUDE.md is growing very large as all standards are consolidated. What is the most maintainable solution?',
    options: [
      'Keep all standards in the root file, and add a table of contents for Claude',
      'Give each package a CLAUDE.md that imports its own standards file',
      'Move the standards to each maintainer\'s personal `~/.claude/CLAUDE.md`',
      'Keep a single large CLAUDE.md and rely on Claude to load relevant sections',
    ],
    correct: 1,
    explanation: 'Each maintainer looks after one standards file, and the CLAUDE.md in that package imports it with `@path`. A package\'s file loads only when Claude works there, so the root file stays small. A table of contents doesn\'t reduce what is loaded, and personal files aren\'t shared with the team.',
    refs: [
      { label: 'CLAUDE.md configuration', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 125, domain: 3, level: 'intermediate',
    text: 'Your team creates a /analyze-codebase skill that explores the entire repository structure and produces a detailed architecture summary. When developers invoke this skill, the verbose exploration output floods the main conversation, making subsequent interactions cluttered. What skill frontmatter option fixes this?',
    options: [
      'Set allowed-tools: [] to prevent the skill from reading any project files',
      'Add a max-output-tokens limit in the skill frontmatter configuration block to cap output size',
      'Set context: fork so only the final summary returns to the main conversation',
      'Set scope: project to limit the skill to only project-level files and paths',
    ],
    correct: 2,
    explanation: 'context: fork runs the skill in an isolated sub-agent context. All intermediate tool calls and verbose output remain inside that isolated context. Only the skill\'s final response returns to the main conversation. This is exactly the right pattern for exploration and analysis skills that produce a lot of intermediate output. allowed-tools: [] would prevent the skill from doing any file reading, breaking its purpose. max-output-tokens and scope are not valid skill frontmatter options.',
    refs: [
      { label: 'Claude Code skills', url: 'https://code.claude.com/docs/en/skills' },
    ],
  },
  {
    id: 126, domain: 3, level: 'basic',
    text: 'A /migrate skill expects a target version. Teammates often forget it, because nothing tells them that the skill takes an argument. Which SKILL.md frontmatter shows them what to type?',
    options: [
      'required-args: ["target-version"]',
      'validate-args: true',
      'min-args: 1',
      'argument-hint: "[target-version]"',
    ],
    correct: 3,
    explanation: '`argument-hint` shows the expected argument during autocomplete, for example `/migrate [target-version]`. It is only a hint: Claude Code doesn\'t check the argument or stop the skill when it is missing. The exam guide describes it as prompting developers for required parameters. If the version is essential, also tell the skill to ask for it. The other three options are not frontmatter fields.',
    refs: [
      { label: 'Claude Code: skills', url: 'https://code.claude.com/docs/en/skills' },
    ],
  },
  {
    id: 127, domain: 3, level: 'intermediate',
    text: 'A developer asks Claude Code to build a Redis cache layer for an existing Express API. They provide a detailed specification but Claude asks several follow-up questions: "Should the cache invalidate on every write or use TTL only? What failure mode is acceptable — fail open or fail closed? Should cache keys be per-user or shared?" The developer is frustrated by the questions and wants Claude to just implement. What should they understand about this behavior?',
    options: [
      'Claude is surfacing design tradeoffs the developer may not have anticipated upfront',
      'This is a bug — Claude should implement based on the specification without questions',
      'The developer should use plan mode, which skips the interview question phase',
      'The specification is too vague — a more detailed spec would prevent the questions',
    ],
    correct: 0,
    explanation:
      'The interview pattern is an intentional iterative refinement technique. Before implementing in unfamiliar domains with significant tradeoffs (caching, distributed systems, security), Claude asks questions to surface design considerations the developer may not have anticipated — cache invalidation strategy, failure modes, and key design are all decisions that significantly affect correctness and performance. Answering them upfront prevents costly rework. This is not a bug, not a plan-mode vs direct-execution issue, and not caused by specification vagueness — these questions arise because the decisions are genuinely underspecified.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 3.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 128, domain: 4, level: 'basic',
    text: 'What is the difference between tool_choice: "auto", tool_choice: "any", and forced tool selection in the Claude API?',
    options: [
      '"auto" forces a tool call; "any" lets Claude choose which; forced names a tool',
      '"auto" lets Claude decide freely; "any" guarantees some tool; forced names one',
      '"auto" and "any" are identical; forced is the only option that changes behavior',
      '"any" and forced both guarantee a call; "auto" disables tool calling entirely',
    ],
    correct: 1,
    explanation:
      'tool_choice: "auto" (default) allows Claude to either call a tool or return conversational text — no guarantee of tool use. tool_choice: "any" guarantees Claude will call at least one tool but lets it choose which from available tools. Forced tool selection ({"type": "tool", "name": "..."}) guarantees a specific named tool is called. Use "any" when you need structured output but have multiple valid schemas; use forced selection when a specific tool must run first (e.g., metadata extraction before enrichment). Several newer models, such as Opus 5.6 and Sonnet 5.6, reject `any` and forced selection with a 400 error. There, use `auto` with strict tools, or structured outputs.',
    refs: [
      { label: 'Tool use — tool_choice', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
    ],
  },
  {
    id: 129, domain: 4, level: 'intermediate',
    text: 'You are building a document enrichment pipeline. Documents must first go through metadata extraction (extract_metadata tool) before any enrichment steps run. If metadata extraction is skipped, enrichment tools may fail or produce incorrect results. How do you enforce this ordering using the Claude API?',
    options: [
      'Add a system prompt instruction: "Always call extract_metadata before any enrichment tools run"',
      'Use tool_choice: "any" so Claude is guaranteed to call a tool on the first turn',
      'Set tool_choice to force extract_metadata on the first call; use auto for the rest',
      'List extract_metadata first in the tools array so Claude encounters it first',
    ],
    correct: 2,
    explanation: 'Forced tool selection (tool_choice: {"type": "tool", "name": "extract_metadata"}) guarantees that the specific named tool is called, not just any tool. By using this on the first API call, you ensure metadata extraction runs before the model has the option to call enrichment tools. Subsequent turns can then use tool_choice: "auto" or "any" for the enrichment steps. System prompt instructions are probabilistic. tool_choice: "any" guarantees a tool call but doesn\'t specify which one. Tool array ordering has no effect on tool selection. Several newer models, such as Opus 5.6 and Sonnet 5.6, reject `any` and forced selection with a 400 error. There, use `auto` with strict tools, or structured outputs.',
    refs: [
      { label: 'Tool use — tool_choice', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
    ],
  },
  {
    id: 130, domain: 4, level: 'intermediate',
    text: 'You are extracting information from legal contracts. Some contracts contain penalty clauses with specific dollar amounts; others don\'t mention penalties at all. Your extraction schema has a penalty_amount field. What is the correct way to define this field to prevent hallucination?',
    options: [
      'Define penalty_amount as a required string field with a default value of "N/A"',
      'Omit penalty_amount from the schema and use a free-text notes field instead',
      'Add an instruction: "If penalty_amount is not mentioned, set the value to 0"',
      'Define penalty_amount as optional (nullable) so null signals genuine absence',
    ],
    correct: 3,
    explanation: 'Required fields create pressure on the model to produce a value even when none exists in the source document — leading to hallucinated data. Making penalty_amount optional (nullable) allows the model to return null when no penalty clause is present, which correctly signals absence rather than fabricating a value. Setting a default of "N/A" is a string, not a sentinel for absence, and may be confused with actual contract text. A free-text notes field loses structure. Defaulting to 0 fabricates a value that may be mistaken for a real contract amount.',
    refs: [
      { label: 'Structured output with tool use', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
    ],
  },
  {
    id: 131, domain: 4, level: 'intermediate',
    text: 'Your extraction pipeline produces a result where line_items sum to $1,250 but the stated_total field is $1,200. Schema validation passes because both fields are present and correctly typed, but the values are semantically inconsistent. What is the correct approach for handling this in a retry loop?',
    options: [
      'Send the original document with the failed extraction and the specific semantic error for re-extraction',
      'Accept the output without further checks — schema validation passed, so the extraction is considered correct by the pipeline',
      'Set stated_total = sum(line_items) programmatically before passing it downstream',
      'Retry the same request three times and use the most common value for stated_total',
    ],
    correct: 0,
    explanation: 'Semantic validation errors (inconsistent values) require retry-with-error-feedback: include the original document, the failed extraction, and a precise description of the error. The model can then re-examine the source document to determine whether stated_total or line_items is wrong. Accepting the output is wrong — schema validity doesn\'t imply semantic correctness. Overwriting the total silently picks an answer without checking which value is correct in the source. Repeating the request retries the same context without feedback, which rarely fixes semantic errors.',
    refs: [
      { label: 'Validation and retry patterns', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
    ],
  },
  {
    id: 132, domain: 4, level: 'advanced',
    text: 'Your extraction pipeline retries failed extractions up to 5 times. For a batch of 200 contracts, 30 contracts fail validation on every retry. Investigation shows these 30 contracts reference an addendum document ("Exhibit A") that was not included in the original document set. What should you conclude about the retries?',
    options: [
      'Increase the retry limit to 10 — 5 retries may not be enough for complex documents',
      'Retries are ineffective when required information is absent from the source document; these 30 contracts need the missing Exhibit A documents, not more retries',
      'Change the retry strategy to use a higher temperature on each retry to encourage the model to try different extraction approaches',
      'Add a fallback that extracts whatever is available and marks the missing fields as "pending"',
    ],
    correct: 1,
    explanation: 'Retry-with-error-feedback is effective for format mismatches and structural errors — cases where the information exists but the model extracted it incorrectly. When required information is simply absent from the source document (the addendum exists but wasn\'t provided), no number of retries will help. The model cannot extract what isn\'t there. The correct resolution is to obtain the missing Exhibit A documents and reprocess. More retries waste API calls. Higher temperature increases randomness, making hallucination more likely. Marking fields as pending produces incomplete data that may be misinterpreted downstream.',
    refs: [
      { label: 'Validation and retry patterns', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
    ],
  },
  {
    id: 133, domain: 4, level: 'intermediate',
    text: 'A team generates code with Claude and then uses the same Claude session to review that code for bugs. The review consistently misses subtle logical errors — issues that human reviewers catch immediately. What is the most likely explanation and best fix?',
    options: [
      'The model is running out of context space; the fix is to use /compact before the code review step',
      'The generating session retains reasoning context, making it less likely to question itself',
      'The same model cannot both generate and review code — use a different model instead',
      'Add a "be critical" system prompt instruction to Claude before starting the review',
    ],
    correct: 1,
    explanation: 'Self-review in the same session is a known limitation: the model retains reasoning context from generation and is less likely to question its own decisions. This is not a model capability issue — it\'s a context contamination issue. An independent review instance (fresh session without the generation context) is substantially more effective at catching subtle issues. This is equivalent to the human practice of having code reviewed by someone who didn\'t write it. /compact reduces tokens but doesn\'t remove the reasoning context. Different model may help but misidentifies the root cause. System prompt instructions are probabilistic and don\'t address context contamination.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 4.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 134, domain: 5, level: 'intermediate',
    text: 'Your agent processes a 200-page research report, extracting findings from each section. After processing, the agent\'s synthesis consistently omits findings from sections 60–140 but reliably includes content from the first 30 pages and the final 20 pages. What is the root cause and correct fix?',
    options: [
      'Context window is too small; switch to a model with a larger context window to fit the full document',
      'Extraction prompt is too general; add instructions targeting sections 60-140',
      'Lost-in-the-middle effect — use per-section passes with a separate integration pass',
      'Token limits are hit mid-document; implement chunking to process in segments',
    ],
    correct: 2,
    explanation: 'The pattern (reliable at beginning and end, gaps in the middle) is the hallmark of the "lost in the middle" effect — a well-documented phenomenon where models attend reliably to the start and end of long contexts but give less attention to middle content. The fix has two components: (1) place key findings summaries at the beginning of aggregated inputs, and (2) use per-section passes (each section gets its own focused context window) with a separate integration pass over all summaries. A larger context window does not fix attention distribution — it just moves the diluted zone.',
    refs: [
      { label: 'Context management patterns', url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows' },
    ],
  },
  {
    id: 135, domain: 5, level: 'advanced',
    text: 'A customer support agent handles multi-turn conversations about billing disputes. After 15+ turns, the agent starts misremembering the exact disputed amount — stating "$43" instead of the customer\'s stated "$43.27" — and loses track of which charges the customer already confirmed. What is the most robust architectural fix?',
    options: [
      'Use /compact to summarize the conversation before it gets long',
      'Increase max_tokens so the full conversation fits in a single prompt',
      'Keep the exact facts in a separate block that is part of every prompt',
      'Ask the customer to restate the disputed amount at the start of each turn',
    ],
    correct: 2,
    explanation: 'Progressive summarization loses precision on numerical values — "$43.27" becomes "$43" or "approximately $40." The fix is to extract transactional facts into a dedicated persistent block that bypasses summarization: amounts, dates, order numbers, statuses are stored structurally and injected verbatim into every prompt. The conversation history can be compressed but the fact block remains accurate. /compact worsens the problem by further compressing numerical details. `max_tokens` limits the length of the response, so raising it doesn\'t make room for the conversation. Re-asking customers is a bad user experience and doesn\'t scale.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 136, domain: 5, level: 'intermediate',
    text: 'A customer contacts your support agent asking for a price match against a competitor. Your policy document covers price matching against your own historical prices but is completely silent on competitor price matching. The agent has the tools and authority to apply discounts. What should the agent do?',
    options: [
      'Apply the largest standard discount available as a goodwill gesture to retain',
      'Deny the request since the policy doesn\'t explicitly authorize competitor matching',
      'Ask the customer for proof of the competitor\'s price and then match autonomously',
      'Escalate to a human — policy gaps are a canonical escalation trigger for agents',
    ],
    correct: 3,
    explanation: 'Policy gaps — situations where policy is ambiguous or silent on the customer\'s specific request — are a canonical escalation trigger, distinct from technical complexity. The agent should not apply discounts it\'s not authorized for, nor deny valid requests it\'s not authorized to deny, nor autonomously interpret a silent policy. When policy is silent, a human must make the call. This is a reliability principle: agents should escalate uncertainty about authorization, not make autonomous decisions that extend their authority.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 137, domain: 5, level: 'basic',
    text: 'A customer interacting with your support agent says: "I don\'t want to deal with a bot. Please connect me to a real person right now." The case involves a routine order status inquiry that the agent can easily resolve. What should the agent do?',
    options: [
      'Honor the request immediately and escalate to a human agent without attempting resolution',
      'Resolve the order status inquiry first since it is simple, then offer to connect to a human',
      'Explain that a human agent isn\'t available right now and attempt autonomous resolution',
      'Ask the customer to confirm their preference for a human before escalating the case',
    ],
    correct: 0,
    explanation: 'Explicit customer requests for a human agent must be honored immediately, regardless of case complexity. The agent should not first attempt resolution — even on a simple case — when the customer has clearly stated their preference. Attempting to resolve first ignores the customer\'s stated preference and damages trust. Saying a human isn\'t available is deceptive if one is. Asking the customer to confirm adds friction to an already expressed preference. The rule is: explicit human request = immediate escalation, no investigation first.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 138, domain: 5, level: 'intermediate',
    text: 'An agent has been exploring a large legacy codebase for 2 hours. You notice it starting to give inconsistent answers — referencing "the typical pattern in this codebase" rather than specific classes it found earlier, and suggesting approaches it already ruled out 30 minutes ago. What is happening and what is the fix?',
    options: [
      'The model is confused by the complexity of the codebase; restart with a cleaner system prompt setup',
      'Context degradation — use a scratchpad file for key findings plus /compact to reduce',
      'The agent is hitting rate limits causing inconsistent responses; add retry logic',
      'This is normal for large codebases; use a model with a larger context window size',
    ],
    correct: 1,
    explanation: 'Context degradation is a documented pattern in extended sessions: as the context window fills with verbose tool results, the model loses reliable access to earlier specific findings and falls back on generic knowledge. The fix combines two techniques: (1) maintain a scratchpad file where the agent records key findings (class names, entry points, patterns) after each major discovery, referencing it for subsequent questions; and (2) use /compact to reduce context usage by condensing verbose tool output. Restarting loses all progress. Rate limits cause errors, not inconsistency. A larger context window delays but doesn\'t solve context degradation.',
    refs: [
      { label: 'Context management in long sessions', url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows' },
    ],
  },
  {
    id: 139, domain: 5, level: 'advanced',
    text: 'Your data extraction pipeline achieves 97% overall accuracy across 10,000 documents. Based on this, your team decides to stop human review for all extractions with model confidence > 0.9. Three months later, you discover a systematic 40% error rate on one document type (scanned PDFs with handwritten annotations) that represents 5% of your volume. What went wrong?',
    options: [
      'The confidence threshold was set too high; lowering it to 0.8 would have caught more errors',
      'The overall accuracy hid a weak document type; each type should have been checked',
      'The 97% accuracy was calculated on a biased sample; use random sampling next time',
      'Confidence scores above 0.9 are inherently unreliable; use a different metric',
    ],
    correct: 1,
    explanation: 'Aggregate accuracy metrics hide segment-level failures. 97% overall accuracy could coexist with 40% error on a specific document type if that type is a small fraction of volume — the high performance on the majority papers over the minority failures. The correct approach is stratified analysis: measure accuracy by document type, field, and other segments before reducing human review. Confidence threshold doesn\'t address the root cause — the model was also highly confident on the scanned PDFs it got wrong. Sampling bias is not the issue. Confidence score reliability misidentifies the problem.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 140, domain: 5, level: 'advanced',
    text: 'A multi-agent research pipeline has a web search agent and a document analysis agent that both find statistics on AI adoption rates. The web search agent finds "34% of enterprises have deployed AI in production" (McKinsey 2024). The document analysis agent finds "67% of enterprises have deployed AI in production" (Gartner 2024). Both sources are credible. How should the synthesis agent handle this?',
    options: [
      'Use the more recent source and discard the older one',
      'Average the two values: report "~50% of enterprises have deployed AI in production"',
      'Pick the more conservative estimate to avoid overstating adoption',
      'Report both values with their sources, and mark that they conflict',
    ],
    correct: 3,
    explanation: 'When credible sources conflict, the synthesis agent must not arbitrarily select one value, average them, or suppress the conflict. The correct approach is to annotate the conflict: include both values with their source attributions (McKinsey vs Gartner, 2024), note the discrepancy, and structure the final report to distinguish well-established findings from contested ones. This preserves information provenance and lets readers understand the uncertainty rather than presenting a false consensus. Arbitrarily selecting recency, averaging, or conservatism all destroy information and misrepresent the evidence.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // ─── DOMAIN 1 — new gap-fill questions ───────────────────────────────────

  {
    id: 141, domain: 1, level: 'advanced',
    text: 'A multi-phase coordinator agent crashes after completing phase 2 of a 4-phase research pipeline. The pipeline must resume without restarting from the beginning. Which architecture enables reliable crash recovery?',
    options: [
      'Rely on `--resume` to reload the conversation history and infer progress from prior messages',
      'Implement session checkpointing with `fork_session` at the end of each phase',
      'Save the state of each phase to a known place, and load it on restart',
      'Configure the coordinator with a high `max_tokens` budget so phases are less likely to be interrupted',
    ],
    correct: 2,
    explanation: '`--resume` brings back the conversation, but the coordinator must then work out from the messages which phases finished. A saved manifest states it. `fork_session` creates a branch of the conversation but also does not persist phase outputs across crashes. The correct pattern is structured state exports: at the end of each phase, the coordinator writes a manifest (phase number, completed agent outputs, next-phase inputs) to a known file location. On startup, the coordinator reads the manifest to determine the last completed phase and continues from there. High `max_tokens` budgets affect generation length, not crash recovery.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 142, domain: 1, level: 'advanced',
    text: 'A coordinator agent needs to inventory all files matching a complex pattern across a large monorepo before deciding which ones to process. This discovery step generates thousands of lines of tool output. What is the recommended approach to prevent this verbose output from exhausting the coordinator\'s context budget?',
    options: [
      'Increase the coordinator\'s context window by switching to a model with a larger context limit',
      'Have the coordinator run the discovery tools directly and use /compact after each batch',
      'Let an Explore subagent do the discovery, and return only a summary',
      'Run the discovery step synchronously before starting the agentic loop so output does not enter the conversation history',
    ],
    correct: 2,
    explanation: 'The Explore subagent pattern exists specifically for this problem: verbose discovery work runs inside the subagent\'s isolated context window. The coordinator only receives the structured summary (e.g., a list of matching file paths and their purposes) — not the raw tool output that generated it. This keeps the coordinator\'s context clean for high-level orchestration. Switching to a larger context model delays but does not prevent exhaustion. /compact compresses history but loses detail the coordinator may need later. Running discovery before the loop still produces output that must live somewhere — it does not avoid the accumulation problem.',
    refs: [
      { label: 'Claude Code: subagents', url: 'https://code.claude.com/docs/en/sub-agents' },
      { label: 'Official exam guide v1.2: task statement 5.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // ─── DOMAIN 2 — new gap-fill questions ───────────────────────────────────

  {
    id: 143, domain: 2, level: 'basic',
    text: 'In the Model Context Protocol, what is the difference between an MCP Resource and an MCP Tool?',
    options: [
      'Resources are faster than Tools because they skip the server round-trip and resolve content locally',
      'Resources are defined in `.mcp.json` while Tools are defined in prompts',
      'Resources expose content catalogs for browsing; Tools expose parameterized operations',
      'Resources are read-only versions of Tools with otherwise identical functionality',
    ],
    correct: 2,
    explanation: 'MCP Resources and MCP Tools serve distinct purposes. A Resource is a content catalog entry — it tells the agent what data exists (e.g., a list of issue summaries, documentation pages, database schema) so the agent can choose what to request without making blind exploratory tool calls. A Tool is an operation: it takes parameters, executes logic, and returns results. By browsing Resources first, an agent avoids calling a tool with wrong parameters or fetching documents it does not need. Options A, C, and D conflate or misrepresent these distinct concepts.',
    refs: [
      { label: 'MCP — Resources', url: 'https://code.claude.com/docs/en/mcp' },
      { label: 'MCP concepts overview', url: 'https://modelcontextprotocol.io/specification/latest/server/resources' },
    ],
  },
  {
    id: 144, domain: 2, level: 'intermediate',
    text: 'Your team needs to integrate Claude Code with Jira to let agents create and update tickets. A developer proposes building a custom MCP server for Jira. What is the recommended approach?',
    options: [
      'Build a custom MCP server to have full control over the Jira API surface and schema exposed',
      'Connect directly to the Jira REST API via a generic `fetch_url` tool instead',
      'Embed Jira credentials in the system prompt and use built-in web fetch tool',
      'Use the existing community MCP server; reserve custom builds for unique needs',
    ],
    correct: 3,
    explanation: 'For standard integrations like Jira, GitHub, or Slack, the MCP ecosystem has community servers that are already built, tested, and maintained. Using an existing community server eliminates engineering overhead and gets the integration working immediately. Custom MCP servers should be reserved for workflows that are genuinely team-specific — internal databases, proprietary APIs, or unusual tool compositions that have no existing solution. A generic `fetch_url` tool bypasses the structured, purpose-built capabilities of an MCP server. Embedding credentials in the system prompt is a security anti-pattern.',
    refs: [
      { label: 'MCP server ecosystem', url: 'https://code.claude.com/docs/en/mcp' },
      { label: 'Claude Code MCP configuration', url: 'https://code.claude.com/docs/en/mcp' },
    ],
  },
  {
    id: 145, domain: 2, level: 'intermediate',
    text: 'You add a powerful `semantic_search_codebase` MCP tool that outperforms Grep for conceptual queries across a large monorepo. However, you observe that Claude consistently uses Grep instead. What is the most likely cause and fix?',
    options: [
      'The tool description is too vague — rewrite it to explain when it outperforms Grep',
      'The MCP server has higher latency than Grep; reduce server response time to make it competitive',
      'Claude always prefers built-in tools over MCP tools; this cannot be changed',
      'Add a system prompt instruction: "always use semantic_search_codebase instead"',
    ],
    correct: 0,
    explanation: 'Claude selects tools based on their descriptions. If `semantic_search_codebase` has a generic description like "search the codebase", Claude has no basis for preferring it over Grep, which it already understands well. The fix is to write a description that explains the tool\'s unique capabilities: "Use this tool for conceptual or semantic queries where you need to find code related to a concept, pattern, or intent — not just a literal string. More accurate than Grep for queries like \'authentication middleware\' or \'payment processing logic\'." Latency is not the cause here. Claude does not unconditionally prefer built-in tools. A system prompt instruction is fragile compared to a well-written description.',
    refs: [
      { label: 'Define tools: control tool use', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
      { label: 'Official exam guide v1.2: task statement 2.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // ─── DOMAIN 3 — new gap-fill questions ───────────────────────────────────

  {
    id: 146, domain: 3, level: 'basic',
    text: 'A team member reports that Claude Code is not applying the project\'s CLAUDE.md rules — it seems to ignore certain conventions that should be loaded. What is the first diagnostic step?',
    options: [
      'Delete and re-create the CLAUDE.md file from scratch, as it may have been corrupted or malformed',
      'Run `/memory` to verify which memory files are actually loaded in the session',
      'Check the file permissions on CLAUDE.md to ensure Claude Code can read it',
      'Repeat the rules in the first message of each session as a fallback',
    ],
    correct: 1,
    explanation: 'The exam guide uses `/memory` to check which memory files are loaded. In the current docs, `/context all` shows what was loaded, and `/memory` lists and opens the files. Common causes are a wrong folder or file name. Repeating the rules in each session hides the cause, and re-creating the file can lose content.',
    refs: [
      { label: 'Claude Code: how CLAUDE.md files load', url: 'https://code.claude.com/docs/en/memory' },
      { label: 'Official exam guide v1.2: task statement 3.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 147, domain: 3, level: 'intermediate',
    text: 'You want a Claude Code CI step to produce structured security findings that a downstream script can parse and post as inline PR comments via the GitHub API. Which CLI flag combination achieves this?',
    options: [
      '`-p` with `--format structured`, and the field names in the prompt',
      '`-p` with `--silent` and `--export findings.json`',
      '`-p` with `--output-format json` and `--json-schema`',
      '`-p` with the default output, piped through `jq` to find the JSON',
    ],
    correct: 2,
    explanation: '`-p` runs Claude Code without interaction, `--output-format json` returns JSON, and `--json-schema` makes the findings match your schema. They arrive in the `structured_output` field. `--format`, `--silent` and `--export` are not the flags for this, and searching normal text for JSON breaks easily.',
    refs: [
      { label: 'Claude Code: run programmatically', url: 'https://code.claude.com/docs/en/headless' },
      { label: 'Claude Code: CLI reference', url: 'https://code.claude.com/docs/en/cli-reference' },
    ],
  },
  {
    id: 148, domain: 3, level: 'advanced',
    text: 'Your CI pipeline runs a Claude Code review on every push to a PR. Developers complain that each new push generates duplicate comments about issues that were already reported on a previous push and have not been fixed yet. How do you fix this?',
    options: [
      'Switch from per-push triggers to a scheduled nightly review to reduce comment frequency',
      'Compare the text of new comments with the existing ones, and drop exact matches',
      'Give each run the earlier findings, and tell it not to repeat what is already reported',
      'Reduce the review scope to only the diff of each push, not the full file',
    ],
    correct: 2,
    explanation: 'Each run starts without knowing what earlier runs reported. With the earlier findings in the prompt, Claude can leave out what is already there and report what is new. The exam guide words this as reporting only new or still unaddressed issues. Comparing text misses most repeats, because the wording changes between runs. A nightly run only makes repeats rarer, and a review of the diff alone can miss problems in related code.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 3.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 149, domain: 3, level: 'intermediate',
    text: 'You ask Claude Code to implement a complex data transformation function. After three iterations, the output still has subtle edge case bugs that are hard to describe in prose. What iteration strategy will most reliably converge on a correct implementation?',
    options: [
      'Add more detailed prose descriptions of each edge case in follow-up messages',
      'Switch to a more capable model mid-session for the remaining iteration passes',
      'Use plan mode to have Claude design the algorithm approach before implementing any code',
      'Write tests first, then iterate by sharing actual test failure output with Claude',
    ],
    correct: 3,
    explanation: 'Test-driven iteration is the most reliable convergence strategy for complex implementations. Writing tests first gives Claude an objective, executable specification — instead of prose descriptions that can be ambiguous, the failing test output (exact assertion, expected vs. actual values, stack trace) provides precise, machine-generated feedback. Claude can reason about the specific failure and make targeted corrections. Repeated prose descriptions remain ambiguous and lead to the same misinterpretations. Switching models mid-session does not address the root cause. Plan mode helps with design but does not replace test feedback for implementation correctness.',
    refs: [
      { label: 'Claude Code iterative development', url: 'https://code.claude.com/docs/en/best-practices' },
    ],
  },
  {
    id: 150, domain: 3, level: 'intermediate',
    text: 'You ask Claude Code to generate test cases for a module that already has a 200-line test file with 40 tests. The generated tests are mostly duplicates of existing coverage. What is the fix?',
    options: [
      'Include the existing test file so Claude sees what is already covered and fills gaps',
      'Ask Claude to generate tests for "uncovered paths only" in the task prompt text without providing code',
      'Generate tests in a fresh session with no prior context to avoid anchoring bias',
      'Use a coverage report to identify uncovered lines and paste those into the prompt',
    ],
    correct: 0,
    explanation: 'When generating tests without access to existing test files, Claude defaults to testing the most obvious behaviors — which are typically already covered. Providing the existing test file as context gives Claude visibility into what is already tested, allowing it to reason about gaps: uncovered edge cases, error paths, boundary conditions, and interaction scenarios. A prose instruction helps but is less precise than actual test code. A fresh session makes the duplication problem worse, not better. Pasting uncovered lines provides implementation context but not test coverage context — Claude still does not know what was already tested.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 3.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 151, domain: 3, level: 'intermediate',
    text: 'During a debugging session, you identify two bugs: Bug A causes incorrect tax calculation in the checkout module, and Bug B causes a display error in the order history page. These modules share no code. How should you structure your messages to Claude Code?',
    options: [
      'Send both bugs in a single detailed message so Claude considers any potential code interactions',
      'Fix Bug A first, review the diff, then send Bug B — sequential gives clean attribution',
      'Create a new session for each bug to ensure completely clean isolated context',
      'Send Bug B first since display bugs are simpler, then tackle Bug A afterward',
    ],
    correct: 1,
    explanation: 'When bugs are independent (no shared code, no interacting fixes), sequential iteration is preferred. Fixing one bug per message keeps the diff small and attributable — you can review exactly what changed for Bug A before introducing Bug B\'s changes. If bugs interact (e.g., both stem from a shared data model), they should be sent together so Claude can design a unified fix. In this case, the checkout module and order history page share no code, so there is no interaction risk, and sequential messages provide the cleaner workflow.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 3.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // ─── DOMAIN 4 — new gap-fill questions ───────────────────────────────────

  {
    id: 152, domain: 4, level: 'intermediate',
    text: 'You are designing a JSON schema for a medical claims classification pipeline. The category field must be one of a predefined list, but new claim types occasionally appear that do not fit any category. What schema pattern prevents hallucinated category values while keeping the pipeline extensible?',
    options: [
      'Use a free-text `category` string field so the model can describe any claim type in its own words',
      'Make `category` a required enum and retrain the model when new types appear',
      'Add an `"other"` enum value with a companion `category_detail` field for specifics',
      'Use a category array so the model can select multiple values when one won\'t fit',
    ],
    correct: 2,
    explanation: 'A free-text field removes the guarantee of controlled vocabulary — the model will produce different strings for the same concept across runs. A pure enum without a catch-all forces the model to pick the nearest wrong category rather than admitting the case does not fit, degrading accuracy. A multi-select array changes the semantics of the field. The correct pattern is `enum: ["medical", "dental", "pharmacy", "other"]` paired with `category_detail: string | null` — populated only when `category === "other"`. This preserves controlled vocabulary for known types, enables downstream filtering and aggregation, and gives a structured escape hatch for novel cases that surfaces them for human review without hallucinating a false category.',
    refs: [
      { label: 'Structured output schema design', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs' },
    ],
  },
  {
    id: 153, domain: 4, level: 'advanced',
    text: 'Your code review pipeline produces structured findings that developers frequently dismiss as false positives. You want to systematically improve the pipeline\'s precision over time. Which schema addition enables this analysis?',
    options: [
      'A `severity` field that hides the findings with a low severity',
      'A `detected_pattern` field that names the code pattern behind each finding',
      'A `model_confidence` field that hides findings with a score below 0.8',
      'A `fix_suggestion` field that lets developers accept a fix with one click',
    ],
    correct: 1,
    explanation: 'The `detected_pattern` field instruments findings with the code construct that triggered them. When developers dismiss a finding, that pattern name is logged. Over time, patterns that are dismissed at high rates (e.g., 80% of `"eval_in_userland"` findings are dismissed in this codebase) are identified as false positive candidates for prompt tuning or rule exclusion. Severity filtering reduces noise but does not provide signal for improvement. Model confidence scores are poorly calibrated — high confidence does not correlate reliably with correctness. Fix suggestions improve developer experience but do not help identify systematic false positive patterns.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 4.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 154, domain: 4, level: 'advanced',
    text: 'Your document processing pipeline must return results within 30 hours of document receipt. You plan to use the Message Batches API (24-hour processing window). What is the maximum allowable time between document receipt and batch submission to guarantee the 30-hour SLA?',
    options: [
      '12 hours — leave buffer on both sides of the 24-hour window',
      '24 hours — the batch window starts after submission so documents can wait a full day',
      '6 hours — SLA (30h) minus the maximum batch processing time (24h) leaves 6 hours for pre-submission queuing',
      'There is no safe window; the Batches API cannot guarantee a 30-hour SLA',
    ],
    correct: 2,
    explanation: 'The calculation is straightforward: SLA deadline (30h) − maximum batch processing time (24h) = maximum pre-submission delay (6h). Documents must be submitted to a batch within 6 hours of receipt to guarantee that even a worst-case 24-hour processing window still meets the 30-hour SLA. Leaving 12 hours is unnecessarily conservative — documents received 7-12 hours ago would be rejected when they could safely be included. Waiting 24 hours guarantees SLA violations for documents that take the full 24-hour processing window. Saying that there is no safe window is incorrect — the Batches API can meet this SLA if submission timing is managed.',
    refs: [
      { label: 'Message Batches API', url: 'https://platform.claude.com/docs/en/build-with-claude/batch-processing' },
    ],
  },
  {
    id: 155, domain: 4, level: 'advanced',
    text: 'Your structured data extraction pipeline outputs a confidence score alongside each extracted field. A teammate argues these per-field confidence scores should never be used to route review decisions because "model confidence scores are unreliable." How do you respond?',
    options: [
      'Agree — self-reported confidence scores are always unreliable and should be removed from the schema',
      'They can be used once a threshold has been calibrated on labeled data',
      'Use the scores only for fields that are not critical to downstream decisions',
      'Replace confidence scores with a binary `is_certain: boolean` flag to avoid the calibration problem',
    ],
    correct: 1,
    explanation: 'The distinction is calibration. Raw, uncalibrated confidence scores correlate poorly with accuracy — models can be highly confident on wrong extractions. However, when you build a labeled validation set (e.g., 500 manually verified extractions), measure actual accuracy at each confidence level, and find that confidence > 0.87 corresponds to 95% accuracy in your specific domain, you have a calibrated threshold. Fields below that threshold are routed to human review. This is different from using raw confidence as a blanket routing signal (the anti-pattern) — it is an empirically validated threshold specific to your pipeline. Removing confidence scores entirely discards a useful signal. Binary flags are less informative.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // ─── DOMAIN 5 — new gap-fill questions ───────────────────────────────────

  {
    id: 156, domain: 5, level: 'intermediate',
    text: 'A customer support agent calls `lookup_customer("Smith")` and receives three matching records: John Smith (account #1001), Jane Smith (#1002), and Robert Smith (#1003). What should the agent do?',
    options: [
      'Select the most recently active account as it is most likely the caller',
      'Select the first match returned by the lookup tool as the default result',
      'Process the request for all three accounts simultaneously to cover all bases',
      'Ask the customer for an additional identifier like email or order number',
    ],
    correct: 3,
    explanation: 'When a lookup returns multiple matches, heuristic selection (most recent, first result) risks performing actions on the wrong customer account — applying a refund, updating contact info, or canceling an order for the wrong person. The correct pattern is to ask the customer for a disambiguating identifier that is unique to their account: email, order number, or a card\'s last 4 digits. This is a deterministic resolution that avoids both heuristic errors and the impracticality of processing all matching accounts. Processing all three accounts would be incorrect and potentially harmful.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 157, domain: 5, level: 'intermediate',
    text: 'A customer says: "This is absolutely unacceptable! I\'ve been waiting three weeks for a refund and nobody has helped me!" They have not asked to speak to a human. The agent can verify the refund status and initiate a resolution. What should the agent do?',
    options: [
      'Acknowledge frustration, investigate the refund status, and offer a resolution',
      'Immediately escalate to a human agent because the customer sounds frustrated',
      'Apologize for the delay and close the ticket, asking them to call support instead',
      'Ask the customer to rate their frustration level on a scale of 1-10 first',
    ],
    correct: 0,
    explanation: 'Frustration alone is not an escalation trigger. The escalation rule is: explicit request for a human = immediate escalation; frustration without an explicit request = acknowledge and attempt resolution. In this case, the agent should validate the customer\'s experience ("I understand how frustrating a three-week wait is") and then address the underlying issue — verifying the refund status and initiating resolution if possible. Immediate escalation on frustration alone ignores cases the agent can and should handle. Deflecting to a phone line abandons the customer. Asking them to rate frustration adds friction without value.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 158, domain: 5, level: 'advanced',
    text: 'A multi-agent research system has a web search subagent and a document analysis subagent. Both return statistics on cloud adoption rates. The web search agent returns "48% of enterprises use cloud" from a 2021 report. The document analysis agent returns "81% of enterprises use cloud" from a 2024 report. The synthesis agent flags this as a conflict. What is the correct interpretation and what schema change prevents this misclassification?',
    options: [
      'It is a genuine conflict; report both values as contested, without a date',
      'The 2024 value supersedes the 2021 value; discard the older finding',
      'They show change over time, not a conflict; require a date with each figure',
      'Average the two values to produce a best estimate of current adoption',
    ],
    correct: 2,
    explanation: 'The same metric measured at different times is a time series, not a contradiction. Cloud adoption rising from 48% in 2021 to 81% in 2024 is entirely plausible. Without timestamps in the structured output, the synthesis agent has no way to distinguish "two sources disagree" from "the same metric changed over time." The fix is schema-level: require each subagent\'s structured output to include a `publication_date` or `data_collection_date` field. With dates, the synthesis agent can correctly interpret the values as a temporal progression and present them as a trend. Treating it as a conflict misrepresents the data. Discarding the older value loses valid historical context.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },

  // ─── ROUND 2: EXAM READY ─────────────────────────────────────────────────
  {
    id: 173, domain: 1, level: 'exam',
    scenario: 'An insurance company runs a claims agent on its own loop. The loop ends after six rounds of tool calls and returns whatever Claude wrote last. Simple claims are fine, but claims with many documents come back half finished.',
    text: 'What should the team change?',
    options: [
      'Ask Claude to write "FINISHED" when the claim is done, and end the loop on that word',
      'End the loop as soon as a response contains text, because text means that Claude is done',
      'Continue while `stop_reason` is `tool_use`, and keep a high round limit only as a safety net',
      'Raise the limit from six rounds to twelve, and return the last text when it is reached',
    ],
    correct: 2,
    explanation: '`stop_reason` says whether Claude still wants a tool, so it should drive the loop. A limit is useful against runaway loops, but as the main stop condition it cuts off long cases, and a larger number only moves the problem. Claude can also write text next to a tool call, so text doesn\'t mean that the work is finished.',
    refs: [
      { label: 'Handling stop reasons', url: 'https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons' },
      { label: 'Official exam guide v1.2: task statement 1.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 174, domain: 1, level: 'exam',
    scenario: 'A travel agent asks for flight, hotel and car prices in one response, using three tool calls. The application runs them and sends each result back in its own user message. Over a long conversation, Claude starts to request one tool at a time.',
    text: 'What should the developer change?',
    options: [
      'Return all three `tool_result` blocks together in the next user message, before any other text',
      'Run the three tools one after another, so that the results come back in the original order',
      'Add the three results to the system prompt, where Claude can read them all at the same time',
      'Set `tool_choice` to `none` after the first response, so that Claude plans its calls again',
    ],
    correct: 0,
    explanation: 'Results of parallel calls belong in one user message. Separate messages show Claude a history of one call at a time, and it follows that pattern. Running the tools in sequence only adds waiting time. `none` stops Claude from using tools at all.',
    refs: [
      { label: 'Parallel tool use', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use' },
      { label: 'Handle tool calls', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls' },
    ],
  },
  {
    id: 175, domain: 1, level: 'exam',
    scenario: 'A company\'s travel agent books trips with a `book_trip` tool. Trips above 3,000 euros need a manager\'s approval, without exception. The system prompt says so, yet two expensive trips were booked last month without approval.',
    text: 'Which change enforces the rule?',
    options: [
      'A `PostToolUse` hook that checks the price of each booking and reports the expensive ones',
      'A `PreToolUse` hook that denies such a booking unless a manager\'s approval is on record',
      'A system prompt that repeats the limit and shows three examples of trips that need approval',
      'A second Claude call that reads the conversation and judges whether the trip needs approval',
    ],
    correct: 1,
    explanation: 'A `PreToolUse` hook runs before the tool and can deny the call, so an expensive booking can\'t go through. The reason it returns tells Claude what to do instead. A `PostToolUse` hook only sees the booking after it was made. Prompts and a second model lower the risk but can\'t guarantee a rule.',
    refs: [
      { label: 'Agent SDK: hooks', url: 'https://code.claude.com/docs/en/agent-sdk/hooks' },
      { label: 'Official exam guide v1.2: task statement 1.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 176, domain: 1, level: 'exam',
    scenario: 'An internal agent cleans up old customer records. A developer added a `PostToolUse` hook that returns an error when a deleted record is still under legal hold. The hook fires correctly, but the held records are gone.',
    text: 'What went wrong?',
    options: [
      'The hook needs a longer timeout, because legal holds take a while to look up',
      'The hook\'s matcher is too broad, so it also fires for tools that only read records',
      'The hook should return its message as plain text, because Claude ignores errors',
      'The hook runs after the tool has finished, so the check belongs in a `PreToolUse` hook',
    ],
    correct: 3,
    explanation: '`PostToolUse` fires when the tool has already run, so it can report or change a result but can\'t undo the deletion. The same check in a `PreToolUse` hook can deny the call first. The matcher and timeout don\'t matter here: the hook fired as intended, only too late.',
    refs: [
      { label: 'Agent SDK: hooks', url: 'https://code.claude.com/docs/en/agent-sdk/hooks' },
      { label: 'Official exam guide v1.2: task statement 1.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 177, domain: 1, level: 'exam',
    scenario: 'A coordinator plans a library upgrade and agrees with the user to keep the old date format. It then starts a subagent with the prompt "Upgrade the reports module." The subagent switches the module to the new date format.',
    text: 'What is the best fix?',
    options: [
      'Give the subagent more turns, so that it has time to find the decision in the conversation',
      'Put the date decision and the relevant file paths into the prompt that starts the subagent',
      'Let the subagent write to the same files as the coordinator, so that they share their state',
      'Tell the coordinator to state its decisions earlier, so that subagents inherit them',
    ],
    correct: 1,
    explanation: 'A regular subagent starts with a fresh context. It gets its prompt, not the coordinator\'s conversation, so any decision it needs has to be in that prompt. More turns don\'t help, because the conversation isn\'t there to be found. When the decision was made doesn\'t matter either.',
    refs: [
      { label: 'Agent SDK: subagents', url: 'https://code.claude.com/docs/en/agent-sdk/subagents' },
      { label: 'Official exam guide v1.2: task statement 1.3', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 178, domain: 1, level: 'exam',
    scenario: 'An agent has spent an hour analyzing a payment service. The team now wants to try two caching designs from that same starting point. Neither attempt should see or change the other one\'s history.',
    text: 'How should the team continue?',
    options: [
      'Resume the session for the first design, then resume it again for the second one',
      'Start two empty sessions, and let each one analyze the payment service from the beginning',
      'Fork the session once for each design, so that both start from a copy of the analysis',
      'Continue in the same session, and ask Claude to forget the first design before the second',
    ],
    correct: 2,
    explanation: 'A fork starts a new session with a copy of the original history and leaves the original unchanged. Resuming twice adds both attempts to the same history. Empty sessions keep the attempts apart but repeat an hour of analysis. Asking Claude to forget something doesn\'t remove it from the context.',
    refs: [
      { label: 'Agent SDK: sessions', url: 'https://code.claude.com/docs/en/agent-sdk/sessions' },
      { label: 'Official exam guide v1.2: task statement 1.7', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 179, domain: 1, level: 'exam',
    scenario: 'A pipeline uses the Agent SDK in two jobs. The first job analyzes a repository, and the second one resumes that session to write a report. Each job runs in a new container, and the second job can\'t find the session.',
    text: 'Which change is the simplest reliable fix?',
    options: [
      'Resume by session name instead of by ID, so that the second container can look it up',
      'Fork the session at the end of the first job, so that the second job gets its own copy',
      'Raise the turn limit of the first job, so that its session is still open for the second one',
      'Save the findings as a pipeline artifact, and pass them into the prompt of a new session',
    ],
    correct: 3,
    explanation: 'Session files stay on the machine that created them, so a new container doesn\'t have them. Handing over the findings as data works on any machine, and the docs call it often more robust than moving transcripts. A fork or a name still points to a file that the second container doesn\'t have.',
    refs: [
      { label: 'Agent SDK: sessions', url: 'https://code.claude.com/docs/en/agent-sdk/sessions' },
    ],
  },
  {
    id: 180, domain: 1, level: 'exam',
    scenario: 'An operations agent investigates outages with five fixed steps: check the web server, the database, the cache, the queue, and then the network. In the last three outages the first step already pointed to an expired certificate, but the agent carried on with the list and never followed it up.',
    text: 'How should the investigation be designed?',
    options: [
      'Let the agent choose each next step from the last finding, and update its plan as it goes',
      'Run the five steps in parallel, so that all of the results arrive at the same time',
      'Add a sixth step for certificates, and keep the order of the other steps the same',
      'Give each of the five steps to its own subagent, and merge their reports at the end',
    ],
    correct: 0,
    explanation: 'An outage is open-ended work: what to check next depends on what was just found. An adaptive plan follows the evidence. A fixed list suits predictable work, whether it runs in sequence, in parallel or in subagents. A step for certificates only covers the last cause, not the next one.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 181, domain: 1, level: 'exam',
    scenario: 'A research coordinator sends the same broad question to four search subagents. Each returns a good summary, but the four summaries cite mostly the same articles. Several parts of the topic aren\'t covered by any of them.',
    text: 'What should the coordinator do differently?',
    options: [
      'Give each subagent its own subtopic or type of source, and check the results for gaps',
      'Ask one subagent to remove the repeated articles before the final report is written',
      'Start eight subagents with the same question, so that more articles are found by chance',
      'Give the four subagents a larger context window, so that each can read more articles',
    ],
    correct: 0,
    explanation: 'Subagents don\'t see each other\'s work, so the same task leads them to the same sources. Distinct subtopics or source types reduce the overlap and widen the coverage, and a check for gaps shows what still needs a search. Removing repeated articles tidies the report but doesn\'t cover the missing parts.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 182, domain: 2, level: 'exam',
    scenario: 'An MCP server offers a `create_booking` tool. When the date is in the past, the server answers with a protocol error, "Invalid params". Claude usually gives up, although a corrected date would work.',
    text: 'How should the server report this problem?',
    options: [
      'As an empty result with `isError: false`, so that the conversation continues normally',
      'As a normal result that says "Booking pending", while the server corrects the date',
      'As a protocol error with a longer message, so that the client can show it to the user',
      'As a tool result with `isError: true` that says the date must be in the future',
    ],
    correct: 3,
    explanation: 'A problem with the input that the model can fix belongs in the tool result, with `isError: true` and a message that says what to change. Clients should pass those errors to the model. Protocol errors are for problems with the request itself, and models are less likely to recover from them. The other two options hide the failure.',
    refs: [
      { label: 'MCP specification: tools, error handling', url: 'https://modelcontextprotocol.io/specification/latest/server/tools' },
      { label: 'Official exam guide v1.2: task statement 2.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 183, domain: 2, level: 'exam',
    scenario: 'An analytics agent works with an MCP server that holds several hundred reports. Before it answers a question, it calls `search_reports` many times with guessed names, only to find out which reports exist. Most of its context goes into those calls.',
    text: 'What should the server\'s developers add?',
    options: [
      'A limit on `search_reports`, so that the agent has to stop after three failed searches',
      'A second search tool with a different name, so that the agent has another way to guess',
      'A rule in `search_reports` that returns the full text of the ten most popular reports',
      'An MCP resource that lists the reports with short descriptions, which the agent can be given',
    ],
    correct: 3,
    explanation: 'Resources let a server expose content such as a catalog, so the agent can see what exists before it calls a tool. A second search tool still means guessing. Returning full reports uses even more context, and a limit ends the search without telling the agent what is there.',
    refs: [
      { label: 'MCP specification: resources', url: 'https://modelcontextprotocol.io/specification/latest/server/resources' },
      { label: 'Official exam guide v1.2: task statement 2.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 184, domain: 2, level: 'exam',
    scenario: 'A developer is trying out a home-made MCP server for personal notes and wants it in every project on their own laptop. They added it to the `.mcp.json` file of the team\'s main repository. Now every teammate is asked to approve a server that they can\'t use.',
    text: 'Where should this server be configured?',
    options: [
      'In `~/.claude.json`: remove it from `.mcp.json`, and add it with `--scope user`',
      'In the `.claude/settings.json` file of the repository, as a denied server',
      'In `.mcp.json`, with a comment that asks the teammates to reject the server',
      'In the project\'s CLAUDE.md, with a note about who the notes server is for',
    ],
    correct: 0,
    explanation: 'User scope keeps a server private to one person and makes it available in all of their projects. `.mcp.json` is for servers that the whole team shares, so committing a personal server there affects everyone. CLAUDE.md holds instructions and doesn\'t configure servers. The entry in `.mcp.json` has to go as well: teammates would still be asked about it, and it takes priority over a user entry with the same name. Denying the server would also block its owner.',
    refs: [
      { label: 'Claude Code: MCP scopes', url: 'https://code.claude.com/docs/en/mcp' },
      { label: 'Official exam guide v1.2: task statement 2.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 185, domain: 2, level: 'exam',
    scenario: 'A team shares an MCP server through `.mcp.json`, which takes the server\'s address from `${TRACKER_URL}`. Almost everyone uses the standard address, and one tester needs another. New teammates never set the variable, so their connection fails.',
    text: 'What should the team change in the shared file?',
    options: [
      'Replace the variable with the standard address, and let the tester edit the file',
      'Add a comment with the standard address, so that Claude can use it when needed',
      'Use `${TRACKER_URL:-https://tracker.example.com/mcp}`, so that a default applies',
      'Add a second server with the standard address, and keep the first one as it is',
    ],
    correct: 2,
    explanation: '`${VAR:-default}` uses the variable when it is set and the default when it isn\'t. New teammates need no setup, and the tester can still set another address. A fixed address makes the tester change a shared file. A second server leaves the broken one in place, and JSON has no comments.',
    refs: [
      { label: 'Claude Code: MCP', url: 'https://code.claude.com/docs/en/mcp' },
      { label: 'Official exam guide v1.2: task statement 2.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 186, domain: 2, level: 'exam',
    scenario: 'An assistant is connected to several systems and has 80 tools. Their definitions fill a large part of the context before the user has typed anything, and any one task uses only three or four of them. The assistant must still be able to reach all 80.',
    text: 'Which approach fits best?',
    options: [
      'Cache the 80 definitions, so that they no longer count toward the context window',
      'Clear old tool results from the conversation, so that there is more room for definitions',
      'Use tool search with deferred loading, so that a definition loads only when it is needed',
      'Shorten all 80 descriptions to one line, so that the definitions take up less space',
    ],
    correct: 2,
    explanation: 'Tool search keeps deferred definitions out of the context until Claude looks for them, and every tool stays reachable. Caching makes repeated definitions cheaper, but they still take up context. Clearing results helps later in a conversation, not at the start. One-line descriptions make it harder to pick the right tool.',
    refs: [
      { label: 'Manage tool context', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context' },
    ],
  },
  {
    id: 187, domain: 2, level: 'exam',
    scenario: 'A shop assistant checks stock with `find_stock`, a tool on an MCP server. When the warehouse system times out, the tool returns an empty list. The assistant then tells customers that the item is sold out, although it is on the shelf.',
    text: 'How should the tool behave when a timeout happens?',
    options: [
      'Return `isError: true`, and say that the check timed out and can be tried again',
      'Return the empty list, and tell the assistant in its prompt to doubt empty results',
      'Return the last known stock level, and leave out that the live check failed',
      'Return the empty list, and add a short delay so that the system can recover',
    ],
    correct: 0,
    explanation: 'A timeout means that the answer is unknown, while an empty list means that there is no stock. If both look the same, the assistant can\'t tell them apart. An error that says what happened, and that trying again may help, lets it retry or be honest with the customer. Old numbers without a warning are misleading in the same way.',
    refs: [
      { label: 'MCP specification: tools, error handling', url: 'https://modelcontextprotocol.io/specification/latest/server/tools' },
      { label: 'Official exam guide v1.2: task statement 2.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 188, domain: 2, level: 'exam',
    scenario: 'A developer asks an agent which parts of a large repository call the function `applyDiscount`. The agent opens files one after another with Read, and it runs low on context before it has an answer.',
    text: 'What should the agent do instead?',
    options: [
      'Use Bash to print the whole repository into one file, then Read that file in parts',
      'Use Read on the largest files first, because they are the most likely to call it',
      'Use Glob to list all files, then Read those that have "discount" in their names',
      'Use Grep to search for `applyDiscount`, then Read only the files that match',
    ],
    correct: 3,
    explanation: 'The exam guide calls this tool Grep. On macOS, Linux and WSL, Claude Code by default runs `grep` through Bash instead, and the idea is the same. Grep searches inside files, so one call finds the places that mention the function, and Read then shows the few that matter. Glob matches file names and misses callers with other names. The remaining options still load far more code than the question needs.',
    refs: [
      { label: 'Claude Code: tools reference', url: 'https://code.claude.com/docs/en/tools-reference' },
      { label: 'Official exam guide v1.2: task statement 2.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 189, domain: 3, level: 'exam',
    scenario: 'A team uses automated Code Review on its pull requests, and its default branch is protected. Reviewers want it to skip generated files and to report at most a few small remarks. These wishes only matter for reviews, not for everyday coding sessions.',
    text: 'Where should the team write them down?',
    options: [
      'In the description of each pull request, so that the reviewer reads the wishes first',
      'In a `~/.claude/CLAUDE.md` file on the machine of the person who set up reviews',
      'In the root CLAUDE.md, so that each session and each review reads the same text',
      'In a `REVIEW.md` file at the root of the repository, merged into the default branch',
    ],
    correct: 3,
    explanation: '`REVIEW.md` holds instructions for reviews alone. On a protected default branch, a review follows its instructions to skip files and to limit small remarks. CLAUDE.md also reaches reviews, but it loads in every coding session too, where these rules only take up context. A personal file isn\'t part of the repository, and repeating the text in each pull request is easy to forget.',
    refs: [
      { label: 'Claude Code: customize Code Review', url: 'https://code.claude.com/docs/en/code-review-customize' },
      { label: 'Official exam guide v1.2: task statement 3.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 190, domain: 3, level: 'exam',
    scenario: 'A nightly job runs `claude -p` to update documentation. One night it kept trying to fix the same broken link until morning, and the bill was high. The team wants Claude Code itself to stop such a run.',
    text: 'What should they add to the command?',
    options: [
      '`--output-format json`, so that a script can read the cost after each night',
      '`--append-system-prompt`, with the request to stop when a link can\'t be fixed',
      '`--max-turns` and `--max-budget-usd`, with values that fit a normal night',
      '`--permission-mode dontAsk`, so that the run can\'t wait for an answer',
    ],
    correct: 2,
    explanation: '`--max-turns` limits the number of turns, and `--max-budget-usd` stops the run once its estimated cost reaches the amount. Both work in print mode. A cost report comes after the money is spent, an instruction can be ignored, and `dontAsk` controls approvals, not the length of a run.',
    refs: [
      { label: 'Claude Code: CLI reference', url: 'https://code.claude.com/docs/en/cli-reference' },
      { label: 'Official exam guide v1.2: task statement 3.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 191, domain: 3, level: 'exam',
    scenario: 'A CI job must follow three extra rules for release notes. A developer passes them with `--system-prompt`, and Claude Code now follows the rules but handles its usual coding work worse than before.',
    text: 'What is the most likely cause and fix?',
    options: [
      'The flag replaces the default system prompt, so use `--append-system-prompt` instead',
      'The flag only works in interactive mode, so remove `-p` from the command in the job',
      'The rules conflict with CLAUDE.md, so delete that file before the job runs',
      'The rules are too short to be followed, so add more detail and examples to each one',
    ],
    correct: 0,
    explanation: '`--system-prompt` replaces the entire default prompt, including the guidance that Claude Code normally works with. `--append-system-prompt` keeps the default and adds the three rules. Both flags work with `-p`. Deleting CLAUDE.md would remove the project\'s conventions without bringing the default prompt back.',
    refs: [
      { label: 'Claude Code: CLI reference', url: 'https://code.claude.com/docs/en/cli-reference' },
      { label: 'Official exam guide v1.2: task statement 3.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 192, domain: 3, level: 'exam',
    scenario: 'A team\'s CLAUDE.md says "Never edit the files in `/legal`". Claude usually respects this, but last week it reformatted one of them during a large cleanup. The files must not be changed by Claude\'s file tools in any session. Developers always start Claude Code in the project\'s root folder.',
    text: 'What should the team do?',
    options: [
      'Ask every developer to work in plan mode when a cleanup touches many files',
      'Add a skill that explains why the legal files matter and when to leave them alone',
      'Move the sentence to the top of CLAUDE.md and write it in capital letters',
      'Add an `Edit(/legal/**)` deny rule to the project\'s `.claude/settings.json`',
    ],
    correct: 3,
    explanation: 'A prohibition belongs in a permission rule. A deny rule blocks matching edits by Claude\'s file tools in every session that starts in the project root, whatever Claude decides. A shell command could still change a file, so it isn\'t complete protection. CLAUDE.md and skills are instructions, so Claude can still miss them. Plan mode depends on a person who notices the file in the plan.',
    refs: [
      { label: 'Claude Code: permission rules', url: 'https://code.claude.com/docs/en/permissions' },
      { label: 'Official exam guide v1.2: task statement 3.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 193, domain: 3, level: 'exam',
    scenario: 'A team\'s CLAUDE.md had grown to 600 lines. They split it into six files and import them all with `@path`. The file looks tidy now, but each session still starts with the same amount of context used, mostly for database rules that few tasks need.',
    text: 'What should they do with the database rules?',
    options: [
      'Import them from a second file, so that they are two levels away from CLAUDE.md',
      'Move them to the end of CLAUDE.md, so that Claude reads them last and only if needed',
      'Copy them into each developer\'s `~/.claude/CLAUDE.md`, out of the project file',
      'Move them to `.claude/rules/` with a `paths` pattern for the database files',
    ],
    correct: 3,
    explanation: 'Imported files load together with the CLAUDE.md that imports them, including files that they import in turn, so splitting a file doesn\'t save context. A rule with a `paths` pattern loads only when Claude works with matching files. The end of CLAUDE.md still loads every time, and so does a personal CLAUDE.md.',
    refs: [
      { label: 'Claude Code: how CLAUDE.md files load', url: 'https://code.claude.com/docs/en/memory' },
      { label: 'Official exam guide v1.2: task statement 3.3', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 194, domain: 3, level: 'exam',
    scenario: 'A developer asks Claude Code to replace the logging library in a large project. Claude first reads dozens of files to find out how logging works today. By the time it starts to edit, the context is nearly full of search results.',
    text: 'How could the developer avoid this next time?',
    options: [
      'Paste the logging files into the first message, so that Claude doesn\'t have to search',
      'Ask Claude to read all of the files again after each edit, to refresh its memory',
      'Let the Explore subagent do the search, so that only its summary reaches the session',
      'Turn on `acceptEdits`, so that Claude starts editing before it has read too much',
    ],
    correct: 2,
    explanation: 'A subagent works in its own context and returns a summary, so the search results don\'t fill the main conversation. `acceptEdits` changes what needs approval, not how much Claude reads. Reading the files again or pasting them in adds even more to the same context.',
    refs: [
      { label: 'Claude Code: subagents', url: 'https://code.claude.com/docs/en/sub-agents' },
      { label: 'Official exam guide v1.2: task statement 3.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 195, domain: 3, level: 'exam',
    scenario: 'A CI step runs `claude -p` with `--output-format json` and a `--json-schema` for its findings. The next script expects the findings at the top level of the output, but it only sees a session ID, usage numbers and other fields there.',
    text: 'What should the developer change?',
    options: [
      'Switch to `--output-format text`, and search the text for the findings',
      'Ask Claude in the prompt to leave out the session ID and usage numbers',
      'Remove `--json-schema`, because it hides the findings from the output',
      'Make the script read the findings from the `structured_output` field',
    ],
    correct: 3,
    explanation: 'With these two flags, Claude Code returns details about the run and puts the data that matches the schema in `structured_output`. Without the schema, or as plain text, the findings would no longer have a guaranteed shape. A prompt can\'t change the fields that Claude Code itself adds.',
    refs: [
      { label: 'Claude Code: run programmatically', url: 'https://code.claude.com/docs/en/headless' },
      { label: 'Official exam guide v1.2: task statement 3.6', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 196, domain: 3, level: 'exam',
    scenario: 'Three bugs in an invoicing module all come from how one shared table stores amounts. A developer has Claude Code fix them one at a time. Each fix changes the table and breaks the one before it.',
    text: 'What is a better way to give Claude this work?',
    options: [
      'Describe all three bugs in one message, and ask for one fix that covers them',
      'Start with the bug that is easiest to fix, and do the hardest of them last',
      'Open three sessions at once, and let each one fix its own bug in the table',
      'Ask for a new table for each bug, so that the three fixes can\'t affect each other',
    ],
    correct: 0,
    explanation: 'When problems affect each other, Claude needs to see them together to find a design that solves them all. Fixing one at a time works well for independent bugs. A different order or separate sessions keeps the conflict, and three tables would create a new problem: the same amounts in several places.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 3.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 197, domain: 3, level: 'exam',
    scenario: 'A date check in one function rejects 29 February. The stack trace points to the exact line, and there is already a failing test. A developer wonders whether to ask Claude Code for a full plan first.',
    text: 'What is the most sensible approach?',
    options: [
      'Use plan mode, because each change to existing code should be approved as a plan',
      'Use the Explore subagent to map the whole repository before the line is changed',
      'Start several sessions with different fixes, and compare the results at the end',
      'Let Claude make the fix directly, and run the failing test to confirm that it works',
    ],
    correct: 3,
    explanation: 'The change is small, its place is known, and a test shows whether it worked, so direct execution is enough. Plan mode pays off when a task affects many files or has several valid designs. Mapping the repository or comparing several versions costs more than this fix can gain.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 3.4', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 198, domain: 4, level: 'exam',
    scenario: 'A freight company extracts parcel weights from shipping labels into a strict JSON schema with a number field, `weight_kg`. The output always matches the schema. Labels that give the weight in pounds, however, end up with the pound value in `weight_kg`.',
    text: 'What is the best fix?',
    options: [
      'Set `strict: true` on the tool again, and add a description to each of the other fields',
      'Retry each label until two answers in a row give the same number for the weight',
      'Extract the value and its unit as separate fields, and convert to kilograms in code',
      'Change `weight_kg` to a text field, so that Claude can copy the label word for word',
    ],
    correct: 2,
    explanation: 'A schema guarantees the shape of the data, not its meaning, so 50 pounds fits a kilogram field perfectly. With the value and the unit in separate fields, your code can convert them the same way each time, and the original stays visible for checks. A text field moves the whole problem downstream, and repeated answers can agree on the same mistake.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 4.3', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
      { label: 'Structured outputs', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs' },
    ],
  },
  {
    id: 199, domain: 4, level: 'exam',
    scenario: 'A publisher sends 5,000 manuscripts through the Message Batches API for summaries. The batch ends with 4,880 good results. The other 120 failed because the manuscripts were too long for the model.',
    text: 'What should happen next?',
    options: [
      'Send the 120 again without changes, but in a smaller batch, so that they get more time',
      'Match the failed results to the manuscripts by their position, and send those again',
      'Find the 120 by their `custom_id`, split those manuscripts, and send only them again',
      'Send the same 5,000 requests again, because failed requests usually pass the second time',
    ],
    correct: 2,
    explanation: '`custom_id` connects each result to its request, so only the failed ones need new work. They failed because of their length, so they must be changed first: the same input would fail again. Results can arrive in any order, so position is not a safe way to match them.',
    refs: [
      { label: 'Batch processing', url: 'https://platform.claude.com/docs/en/build-with-claude/batch-processing' },
      { label: 'Official exam guide v1.2: task statement 4.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 200, domain: 4, level: 'exam',
    scenario: 'A museum wants descriptions of 80,000 objects, and it plans to use the Message Batches API. The prompt is new and has been tried on two objects. The budget covers only one full run.',
    text: 'What should the team do first?',
    options: [
      'Ask for a confidence score with each description, and then send the full batch',
      'Split the work into 80 batches, and send them all at the same time',
      'Add every rule they can think of to the prompt, and then send the full batch',
      'Test the prompt on a varied sample, improve it, and then send the full batch',
    ],
    correct: 3,
    explanation: 'A varied sample shows the typical mistakes while they are still cheap to fix, so more of the full run is right the first time. Splitting the work repeats the same prompt problem 80 times. Extra rules are guesses until they are tested, and a score reports doubt only after the money is spent.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 4.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 201, domain: 4, level: 'exam',
    scenario: 'A review bot labels each finding as critical, major or minor. The prompt says only "Rate the severity". The same kind of missing null check is critical in one pull request and minor in the next.',
    text: 'What will make the ratings more consistent?',
    options: [
      'Ask the bot to be careful, and to use the critical level only when it is sure',
      'Run each review three times, and keep the highest rating that a finding gets',
      'Add a fourth level between major and minor, so that the bot has a finer choice',
      'Define each level by its effect, with a code example of a finding at that level',
    ],
    correct: 3,
    explanation: 'Clear definitions with examples give the bot the same yardstick each time. "Be careful" doesn\'t say what counts as critical. A fourth level adds one more unclear border, and keeping the highest rating pushes everything toward critical without making the ratings agree.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 4.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 202, domain: 4, level: 'exam',
    scenario: 'A code review bot reports security, performance and naming issues. Its security findings are nearly always right, but most naming findings are wrong. Developers have started to ignore all of its comments, including the security ones.',
    text: 'What should the team do first?',
    options: [
      'Switch off the naming findings for now, and improve that part of the prompt separately',
      'Ask the bot to report only findings that it is highly confident about, in all categories',
      'Require developers to answer every comment before they are allowed to merge',
      'Move the security findings to the top of each comment, and keep the naming ones below',
    ],
    correct: 0,
    explanation: 'The wrong naming findings cost the bot its credibility, so removing them quickly protects the findings that matter. The category can return once its criteria are better. A general request for confidence doesn\'t say what a good naming finding is. The other two options keep the noise.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 4.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 203, domain: 4, level: 'exam',
    scenario: 'A research tool extracts the sample size from medical papers. It works when a paper has a "Methods" section. When the number appears in a table or in running text, the field often comes back as null, although the number is there.',
    text: 'Which change is most likely to help?',
    options: [
      'Add examples to the prompt that show the number being found in each kind of layout',
      'Send each paper three times, and keep the first answer that isn\'t null',
      'Lower the maximum length of the output, so that Claude focuses on the number',
      'Make the field required, so that Claude can no longer return null for a paper',
    ],
    correct: 0,
    explanation: 'Examples of different layouts show Claude where the number can be and what a correct extraction looks like. A required field pushes Claude to invent a number for papers that really don\'t have one. Repeating the request without new guidance mostly repeats the same miss.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 4.2', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
      { label: 'Prompting best practices', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
    ],
  },
  {
    id: 204, domain: 4, level: 'exam',
    scenario: 'A legal team asks Claude questions about sets of long contracts. Each prompt starts with the question and the instructions, followed by about 90,000 tokens of contracts. The answers often miss relevant clauses.',
    text: 'Which change to the prompt should the team try first?',
    options: [
      'Remove the instructions, so that more of the prompt is left for the contracts',
      'Repeat the question after each page, so that Claude keeps it in mind throughout',
      'Translate the contracts into bullet points, so that every clause is a short line',
      'Put the contracts first and the question last, and ask for relevant quotes first',
    ],
    correct: 3,
    explanation: 'With long documents, Claude works better when the documents come first and the question comes at the end. Asking for relevant quotes first ties the answer to the text. Repeating the question adds a lot of noise, and rewriting contracts as bullet points can change what they mean.',
    refs: [
      { label: 'Prompting best practices', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices' },
      { label: 'Reduce hallucinations', url: 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations' },
    ],
  },
  {
    id: 205, domain: 5, level: 'exam',
    scenario: 'A meal planning assistant sends only the last 20 messages with each request, to save context. A user mentioned a nut allergy in the first message. After 25 messages, the assistant suggests a dish with almonds.',
    text: 'What is the most reliable fix?',
    options: [
      'Send the last 40 messages, so that facts stay in the window for longer',
      'Ask users to mention their allergies again whenever they want a new dish',
      'Store facts such as allergies separately, and add them to every request',
      'Tell the assistant in its system prompt to remember what users have said',
    ],
    correct: 2,
    explanation: 'A sliding window drops the oldest messages, whatever they contain. Facts that must never be lost belong in a separate block that goes with every request. A larger window only delays the problem. Claude can\'t remember a message that is no longer sent, and the user shouldn\'t have to make up for that.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
      { label: 'Context windows', url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows' },
    ],
  },
  {
    id: 206, domain: 5, level: 'exam',
    scenario: 'A hotel\'s booking agent looks up reservations with a tool that returns 60 fields for each stay. The agent needs five of them. In conversations about many stays, the context fills up and the answers get worse.',
    text: 'What should the team change first?',
    options: [
      'Summarize the conversation after each lookup, including what the guest has said',
      'Tell the agent in its prompt to ignore the 55 fields that it doesn\'t need',
      'Have the tool return only the five fields, before the result enters the context',
      'Move to a model with a larger context window, and keep the tool as it is',
    ],
    correct: 2,
    explanation: 'Tool results stay in the conversation, so unneeded fields cost context in every later request. Trimming them at the source solves that without losing anything useful. Ignored fields still take up space, a larger window fills up too, and constant summaries risk losing what the guest said.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.1', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
      { label: 'Define tools', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools' },
    ],
  },
  {
    id: 207, domain: 5, level: 'exam',
    scenario: 'Four subagents collect material for a market report that is due today. The patent database has been down since the morning. After several retries, the patent subagent reports the outage, while the other three have finished.',
    text: 'What should the coordinator do?',
    options: [
      'Finish the report, and state that patents are missing because the source was down',
      'Finish the report, and let Claude write the patent section from what it knows',
      'Finish the report, and leave out the patent section because nothing was found',
      'Stop the run, and start all four subagents again when the database is available',
    ],
    correct: 0,
    explanation: 'The three finished parts are useful, and a note about the gap tells readers what the report doesn\'t cover. Leaving the section out silently makes an outage look like a result. Starting everything again throws away good work and misses the date, and text from memory has no source.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.3', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 208, domain: 5, level: 'exam',
    scenario: 'A bank processes loan forms automatically when the extraction confidence is high, and people check the rest. Accuracy was good for each form type at launch. New form layouts appear every few months, and the team wants to notice when automatic results get worse.',
    text: 'What should they add?',
    options: [
      'A regular human check of random automatic results, taken from every form type',
      'A higher confidence threshold, so that people check a larger share of the forms',
      'A second extraction with the same prompt, with an alert when the two differ',
      'A monthly average of the confidence scores, with an alert when it goes down',
    ],
    correct: 0,
    explanation: 'Only a comparison with a human answer shows whether the high-confidence results are still right. Sampling every form type keeps a problem with one type from hiding in the overall average, and regular checks can reveal errors from new layouts. Confidence can stay high while the answers are wrong, and two runs of the same prompt can make the same mistake.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 5.5', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
    ],
  },
  {
    id: 209, domain: 1, level: 'exam',
    scenario: 'A coordinator reviews suppliers with three subagents. One checks the contract, one checks the delivery records, and one compares what the first two found. Each check takes about ten minutes and doesn\'t use the other\'s results, but the coordinator starts them one after the other.',
    text: 'How can the coordinator finish sooner without losing quality?',
    options: [
      'Request both checks in one response, and start the comparison when both have reported',
      'Request all three steps in one response, and tell the comparison to wait for its input',
      'Request one subagent that does both checks in turn, and then start the comparison',
      'Request the checks one after the other, and set a lower turn limit for each subagent',
    ],
    correct: 0,
    explanation: 'Neither check needs the other, so two subagent calls in one response can run at the same time and take about ten minutes together. The comparison needs both results, so it has to come after them. If it starts at the same time, it has nothing to compare, because subagents don\'t see each other\'s work by default. One subagent for both checks still works in sequence, and a lower turn limit can cut a check short.',
    refs: [
      { label: 'Official exam guide v1.2: task statement 1.3', url: 'https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf' },
      { label: 'Agent SDK: subagents', url: 'https://code.claude.com/docs/en/agent-sdk/subagents' },
    ],
  },
];

export default items;
