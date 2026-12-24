import type { Flashcard } from '@site/src/lib/types';

const items: Flashcard[] = [
  // 1b
  { id: 7, domain: 1, front: 'Which AgentCore capability turns existing APIs and Lambda functions into agent tools?', back: 'AgentCore Gateway, behind one MCP endpoint.\n\n• Runtime hosts agent code that you bring\n• Memory keeps context and facts about the user' },
  { id: 8, domain: 1, front: 'When do you need AgentCore Runtime instead of the harness?', back: 'When you need your own framework, a graph-style workflow or two-way streaming.\n\nOtherwise start with the harness: you declare the model, prompt and tools, and AWS runs the loop.' },
  { id: 9, domain: 1, front: 'A model needs a GPU and traffic is occasional. Why not SageMaker Serverless Inference?', back: 'Serverless Inference has no GPU support.\n\nIf requests can wait in a queue, use Asynchronous Inference, which can scale to zero instances.' },
  { id: 10, domain: 1, front: 'Can a reranker fix a search that misses the right document?', back: 'No. It only reorders the results it receives.\n\nIf exact codes are missed, use hybrid search on a vector store that supports it.' },
  { id: 11, domain: 1, front: 'What lets a role in another account query a Bedrock knowledge base directly?', back: 'A resource policy on the knowledge base and an IAM policy on the calling role.\n\nOnly managed knowledge bases support resource policies, and they cover read access, not management.' },
  // 2b
  { id: 31, domain: 2, front: 'You turn on automatic rotation for a KMS key. What happens to data that is already encrypted?', back: 'Nothing. It is not re-encrypted, and it still decrypts.\n\nKMS keeps the old key material and uses new material from then on. The key ID and ARN stay the same.' },
  { id: 32, domain: 2, front: 'How do you rotate a KMS key with imported material and keep its ARN?', back: 'Import new material into the same key, then start an on-demand rotation.\n\nAutomatic rotation does not support imported material. Keep the old material: if any of it expires or is deleted, the key stops working.' },
  { id: 33, domain: 2, front: 'Which two policies let a role in another account use your KMS key?', back: 'The key policy in your account and an IAM policy in theirs.\n\nThe key must be customer managed. The policy of an AWS managed key cannot be edited.' },
  { id: 34, domain: 2, front: 'ML-KEM or ML-DSA: which one keeps data confidential?', back: 'ML-KEM. It establishes a shared secret that you use to encrypt.\n\nML-DSA only signs, for example firmware that devices verify years later.' },
  { id: 35, domain: 2, front: 'How many HSMs does AWS recommend when a CloudHSM application keeps creating keys it cannot lose?', back: 'At least three, in different Availability Zones.\n\nTwo is only the minimum for creating keys in a CloudHSM key store. Backups are periodic and can miss a new key.' },
];

export default items;
