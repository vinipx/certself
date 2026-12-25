import type { CheatsheetItem } from '@site/src/lib/types';

const items: CheatsheetItem[] = [
  // Domain 1
  { id: 1, domain: 1, tag: 'Retrieval', title: 'Match the fix to the symptom', body: 'Codes not found: hybrid search.\nWrong country or product: metadata filter.\nRight chunk, too low: reranker.\nQuestion in several parts: query decomposition.\nTotals: structured data and SQL.' },
  { id: 2, domain: 1, tag: 'Chunking', title: 'Need precision and context? Use parents', body: 'Hierarchical chunking matches small child chunks and returns their parents.\n\nBroken tables aren\'t a chunking problem. Change the parser.' },
  { id: 3, domain: 1, tag: 'Resilience', title: 'Match the response to the outage', body: 'Seconds: retry with backoff and jitter.\nBusy Region: cross-Region inference profile.\nMinutes: circuit breaker with a fallback.\n\nData must stay in an area: geographic profile, not global.' },
  { id: 4, domain: 1, tag: 'Vectors', title: 'Pick a vector store by its use', body: 'Many vectors, few queries: S3 Vectors.\nHigh query rate or very low latency: OpenSearch.\nData already in PostgreSQL: Aurora with pgvector.' },
  { id: 5, domain: 1, tag: 'Prompts', title: 'Applications call a fixed version', body: 'Prompts: call a version, never the draft.\nFlows: call an alias, and move the alias to release or roll back.' },
  // Domain 2
  { id: 6, domain: 2, tag: 'Agents', title: 'AgentCore in one line each', body: 'Runtime runs it.\nGateway gives it tools.\nPolicy limits the tools.\nMemory remembers.\nIdentity holds the credentials.\nObservability shows the steps.\nEvaluations score them.' },
  { id: 7, domain: 2, tag: 'Delivery', title: 'Who is waiting?', body: 'A person: stream.\nAnother system: queue or event.\nNobody: batch inference.\nThe workflow, for a person: callback with a task token.' },
  { id: 8, domain: 2, tag: 'Errors', title: 'Read the type before you retry', body: 'Throttling or service unavailable: backoff and jitter.\nValidation: change the request.\nAccess denied: fix the permission.' },
  { id: 9, domain: 2, tag: 'Hosting', title: 'SageMaker AI for models you host', body: 'Too large for one GPU: large model inference container.\nIdle for hours: scale to zero. Requests fail until an instance is back.\nLarge or slow requests: Asynchronous Inference.\n\nServerless Inference has no GPUs.' },
  // Domain 3
  { id: 10, domain: 3, tag: 'Guardrails', title: 'One policy for each problem', body: 'Harmful text and prompt attacks: content filters.\nA subject: denied topics.\nPersonal data: sensitive information filters.\nUnsupported claims: grounding check.\nRules as logic: Automated Reasoning.' },
  { id: 11, domain: 3, tag: 'Audit', title: 'Who called, or what was said?', body: 'Who and when: CloudTrail.\nPrompt and response: invocation logging, which is off by default.\n\nTurn it on before you need it.' },
  // Domain 4
  { id: 12, domain: 4, tag: 'Caching', title: 'Fixed text first, question last', body: 'Prompt caching needs an identical start.\n\nTo skip the model call, use an exact or semantic cache. Never share it where answers depend on the user.' },
  { id: 13, domain: 4, tag: 'Metrics', title: 'Same first token, slower end: check answer length', body: 'More output tokens: longer answers.\nSame output tokens: the model is writing more slowly.\nFirst token also later: longer prompt, or a wait before the start.' },
  // Domain 5
  { id: 14, domain: 5, tag: 'Evaluation', title: 'Retrieval first, then generation', body: 'Right passage missing: fix the search.\nRight passage there, wrong answer: fix the prompt and add a grounding check.\n\nRun the same test set on every change.' },
  { id: 15, domain: 5, tag: 'Releases', title: 'Shadow, then canary', body: 'Shadow: real requests, nobody sees the answers.\nCanary: a small share of users, with alarms that roll back.' },
];

export default items;
