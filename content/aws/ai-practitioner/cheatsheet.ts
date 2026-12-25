import type { CheatsheetItem } from '@site/src/lib/types';

const items: CheatsheetItem[] = [
  // Domain 1
  { id: 1, domain: 1, tag: 'ML basics', title: 'Pick the technique', body: 'A number: regression. A category: classification. Unlabeled groups: clustering. Learning from rewards: reinforcement learning. A known rule: no ML at all.' },
  { id: 2, domain: 1, tag: 'ML basics', title: 'Pick the metric', body: 'Misses are costly: recall. False alarms are costly: precision. Both matter: F1. Don\'t trust accuracy when one class is rare.' },
  { id: 3, domain: 1, tag: 'Services', title: 'Pick the AI service', body: 'Text meaning: Comprehend. Scanned forms: Textract. Images and video: Rekognition. Speech to text: Transcribe. Text to speech: Polly. Languages: Translate. Chatbot: Lex. Recommendations: Personalize.' },
  { id: 4, domain: 1, tag: 'Inference', title: 'Pick the inference type', body: 'Steady and fast: real-time. Now and then: serverless. Large files or long jobs: asynchronous. A whole dataset: batch transform.' },
  // Domain 2
  { id: 5, domain: 2, tag: 'Services', title: 'Pick the GenAI service', body: 'Models through an API: Bedrock. Your own training: SageMaker AI. Running agents: AgentCore. Writing agents: Strands Agents. Writing software: Kiro. Business users: Amazon Quick.' },
  { id: 6, domain: 2, tag: 'Cost', title: 'Pay less for tokens', body: 'Send less context, ask for shorter answers and use a smaller model. If the work can wait, use batch inference. If requests share a long text, use prompt caching.' },
  // Domain 3
  { id: 7, domain: 3, tag: 'Customization', title: 'What to try first', body: 'Better prompt, then RAG for facts, then fine-tuning for style or skill. Pre-training is almost never the answer.' },
  { id: 8, domain: 3, tag: 'Prompting', title: 'Pick the prompt technique', body: 'Hard to describe: few-shot. Several steps: chain-of-thought. Keep something out of an image: negative prompt. Reuse: template.' },
  { id: 9, domain: 3, tag: 'Evaluation', title: 'Pick the evaluation', body: 'Summary: ROUGE. Translation: BLEU. Same meaning, other words: BERTScore. Taste: people. RAG: test the search and the answer separately. Agent: task completion.' },
  // Domain 4
  { id: 10, domain: 4, tag: 'Responsible AI', title: 'Unfair results', body: 'Look at the data first: is each group represented? Then compare results per group, because averages hide gaps.' },
  { id: 11, domain: 4, tag: 'Responsible AI', title: 'Document, block or explain', body: 'Model Cards document a model. Guardrails block content. Explainability shows why a model decided something. One doesn\'t replace another.' },
  // Domain 5
  { id: 12, domain: 5, tag: 'Security', title: 'Pick the security service', body: 'Personal data in S3: Macie. Personal data in answers: Guardrails. Vulnerabilities: Inspector. Private connection: PrivateLink. Keys: KMS. Agent limits: Policy in AgentCore.' },
  { id: 13, domain: 5, tag: 'Governance', title: 'Pick the evidence', body: 'Who made the call: CloudTrail. What was said: invocation logging. How settings changed: Config. AWS audit reports: Artifact.' },
];

export default items;
