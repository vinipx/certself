import type { Flashcard } from '@site/src/lib/types';

const items: Flashcard[] = [
  // Domain 1
  { id: 1, domain: 1, front: 'What must you do when you change the embedding model?', back: 'Embed every document again.\n\nVectors from different models can\'t be compared, even at the same length. Build a second index, compare, then switch.' },
  { id: 2, domain: 1, front: 'What does hierarchical chunking return?', back: 'The larger parent of the small chunk that matched.\n\nSmall chunks match precisely, and large ones give context. You may get fewer results than you asked for.' },
  { id: 3, domain: 1, front: 'When do you need hybrid search?', back: 'When people search for exact codes or names as well as meaning.\n\nThe vector store must support it and have a filterable text field.' },
  { id: 4, domain: 1, front: 'What can a reranker not do?', back: 'Find a passage that the search missed.\n\nIt only changes the order of what came back.' },
  { id: 5, domain: 1, front: 'Geographic or global inference profile: which keeps processing in the EU?', back: 'Geographic.\n\nA global profile can send a request to commercial Regions around the world.' },
  { id: 6, domain: 1, front: 'How do you share one GPU model between many LoRA adapters?', back: 'With adapter inference components on SageMaker AI.\n\nThey use the compute of one base inference component. Each request names its adapter.' },
  { id: 7, domain: 1, front: 'What does a structured output guarantee, and what not?', back: 'The format, not the facts.\n\nThe JSON follows your schema, but a value can be wrong. If the answer hits max_tokens, the JSON is cut off.' },
  { id: 8, domain: 1, front: 'Which knowledge base answers "What was our total revenue?"', back: 'One that is connected to structured data.\n\nIt turns the question into SQL. Vector search returns a few similar rows and can\'t add up all of them.' },
  // Domain 2
  { id: 9, domain: 2, front: 'Who runs the tool in client-side tool use?', back: 'Your application.\n\nThe model only asks for it by name, with inputs. Your code checks them, runs the tool and returns the result.' },
  { id: 10, domain: 2, front: 'How does AgentCore Runtime keep users apart?', back: 'Each session runs in its own microVM.\n\nUse a different session ID for each user, and check who owns it. A session can last up to eight hours on microVMs.' },
  { id: 11, domain: 2, front: 'What does long-term memory in AgentCore need?', back: 'At least one memory strategy.\n\nWithout one, only the raw turns of short-term memory are kept.' },
  { id: 12, domain: 2, front: 'Which Step Functions pattern waits for a person?', back: 'Wait for a callback with a task token.\n\nIt needs a Standard workflow. Express supports only request response.' },
  { id: 13, domain: 2, front: 'How do you pass 29 seconds in API Gateway with a long answer?', back: 'Set the response transfer mode to STREAM.\n\nThis works on REST APIs with a proxy integration, for up to 15 minutes. The function behind it must stream as well.' },
  { id: 14, domain: 2, front: 'One message in an SQS batch fails. How do you avoid repeating the others?', back: 'Return a partial batch response.\n\nSQS can still deliver a message twice, so make the work safe to repeat.' },
  // Domain 3
  { id: 15, domain: 3, front: 'What is the risk of asynchronous guardrail mode with streaming?', back: 'Users can see text before it has been checked.\n\nMasking of sensitive information isn\'t supported in this mode. Synchronous mode checks first.' },
  { id: 16, domain: 3, front: 'How do you require one guardrail across an organization?', back: 'With an Amazon Bedrock policy in AWS Organizations.\n\nFor roles in one account, use the IAM condition key bedrock:GuardrailIdentifier.' },
  { id: 17, domain: 3, front: 'CloudTrail or invocation logging: which one has the prompt text?', back: 'Model invocation logging.\n\nIt is off by default. CloudTrail shows who made a call and when.' },
  { id: 18, domain: 3, front: 'What does the sensitive information filter miss in tool use?', back: 'The inputs of tool calls and the results that you return.\n\nCheck them in code, for example with ApplyGuardrail.' },
  { id: 19, domain: 3, front: 'What is indirect prompt injection?', back: 'An attack hidden in content that the model reads, such as a web page.\n\nCheck outside text, and limit what the tools can do.' },
  // Domain 4
  { id: 20, domain: 4, front: 'Prompt caching or semantic caching: which one skips the model?', back: 'Semantic caching.\n\nPrompt caching lowers the price of a repeated start, but the model still writes each answer.' },
  { id: 21, domain: 4, front: 'Why set max_tokens close to the real length?', back: 'The full value comes off your quota when a request starts.\n\nA high value causes throttling even when the answers are short.' },
  { id: 22, domain: 4, front: 'InvocationLatency rises and TimeToFirstToken stays the same. Why?', back: 'The answers are probably longer.\n\nCompare OutputTokenCount before and after. If it is the same, the model is writing more slowly.' },
  // Domain 5
  { id: 23, domain: 5, front: 'What does a retrieve-only evaluation tell you?', back: 'Whether the search finds the right passages.\n\nIf it does and answers are still wrong, look at the prompt or the model.' },
  { id: 24, domain: 5, front: 'Shadow test or canary: which one can\'t hurt users?', back: 'A shadow test.\n\nThe new model gets a copy of the requests, and nobody sees its answers. A canary serves a small share of real users.' },
  { id: 25, domain: 5, front: 'When is it useless to retry a Bedrock error?', back: 'When it is a ValidationException.\n\nThe request itself is wrong, so it fails every time. Change the request.' },
];

export default items;
