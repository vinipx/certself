import type { Flashcard } from '@site/src/lib/types';

const items: Flashcard[] = [
  // Domain 1
  { id: 1, domain: 1, front: 'What is the difference between training and inference?', back: 'Training is when a model learns. Inference is when you use it.\n\nTraining happens before inference, and again when the model needs an update.' },
  { id: 2, domain: 1, front: 'What are regression, classification and clustering for?', back: 'A number, a category, and groups that nobody has labeled.\n\nRegression and classification are supervised. Clustering is unsupervised.' },
  { id: 3, domain: 1, front: 'What is the difference between precision and recall?', back: 'Precision: how many flagged cases were right. Recall: how many real cases were found.\n\nFalse alarms are costly: precision. Misses are costly: recall.' },
  { id: 4, domain: 1, front: 'When should you not use machine learning?', back: 'When a fixed rule gives the exact answer.\n\nTax rates and shipping fees are good examples.' },
  { id: 5, domain: 1, front: 'What is data drift?', back: 'Live data stops looking like the training data.\n\nPredictions slowly get worse. Monitor the model and retrain it on recent data.' },
  { id: 6, domain: 1, front: 'What is the difference between Amazon Textract and Amazon Comprehend?', back: 'Textract gets text out of documents. Comprehend finds meaning in text.\n\nTextract also reads forms, tables and handwriting. Comprehend finds sentiment, names and key phrases.' },
  // Domain 2
  { id: 7, domain: 2, front: 'What is a token?', back: 'A small piece of text that a model reads or writes.\n\nIt may be a word or part of one. On-demand pricing counts input and output tokens.' },
  { id: 8, domain: 2, front: 'What is an embedding?', back: 'A list of numbers that represents meaning.\n\nSimilar things have similar embeddings, which makes search by meaning possible.' },
  { id: 9, domain: 2, front: 'What can an AI agent do that a simple chatbot can\'t?', back: 'Plan steps and take actions with tools to reach a goal.\n\nA simple chatbot only answers.' },
  { id: 10, domain: 2, front: 'What is the Model Context Protocol (MCP)?', back: 'An open standard for connecting AI applications to tools and data.\n\nIt replaces custom code for each connection.' },
  { id: 11, domain: 2, front: 'When do you choose Amazon Bedrock over Amazon SageMaker AI?', back: 'When you want to use foundation models through an API, with no servers to manage.\n\nChoose SageMaker AI for control over training and hosting your own model.' },
  { id: 12, domain: 2, front: 'What is the difference between Strands Agents and Amazon Bedrock AgentCore?', back: 'Strands Agents is for writing an agent. AgentCore is for running it.\n\nStrands is an open-source SDK. AgentCore is a set of managed services and works with any framework.' },
  // Domain 3
  { id: 13, domain: 3, front: 'When do you choose RAG over fine-tuning?', back: 'When the model needs facts, above all facts that change.\n\nFine-tuning is better for a style or a narrow skill.' },
  { id: 14, domain: 3, front: 'What does temperature control?', back: 'How random the answers are.\n\nLow for facts and data extraction. High for ideas and creative writing.' },
  { id: 15, domain: 3, front: 'What is chain-of-thought prompting?', back: 'Asking the model to work step by step before it answers.\n\nIt helps with math and other problems that have several steps.' },
  { id: 16, domain: 3, front: 'What are ROUGE, BLEU and BERTScore for?', back: 'Summaries, translations, and comparing meaning.\n\nROUGE and BLEU match words. BERTScore compares embeddings, so different words can still score well.' },
  { id: 17, domain: 3, front: 'What is model distillation?', back: 'A small model learns from the answers of a large one.\n\nThe small model is faster and cheaper for that task.' },
  { id: 18, domain: 3, front: 'What does prompt caching do?', back: 'It reuses the part of a prompt that stays the same.\n\nThis lowers delay and input cost when many requests share a long text.' },
  // Domain 4
  { id: 19, domain: 4, front: 'What is the difference between overfitting and underfitting?', back: 'Overfitting: good on training data, poor on new data. Underfitting: poor on both.\n\nOverfitting goes with high variance, underfitting with high bias.' },
  { id: 20, domain: 4, front: 'What is subgroup analysis?', back: 'Measuring a model\'s results for each group separately.\n\nIt shows unfair differences that a good average can hide.' },
  { id: 21, domain: 4, front: 'What does an Amazon SageMaker Model Card contain?', back: 'A model\'s intended use, risk rating, training details and results.\n\nIt documents a model. It doesn\'t block anything.' },
  // Domain 5
  { id: 22, domain: 5, front: 'What is the difference between CloudTrail and model invocation logging?', back: 'CloudTrail records who made a call. Invocation logging keeps the prompts and answers.\n\nInvocation logging is off until you turn it on.' },
  { id: 23, domain: 5, front: 'What is the difference between Amazon Macie and Amazon Inspector?', back: 'Macie finds sensitive data in S3. Inspector finds vulnerabilities in software.' },
  { id: 24, domain: 5, front: 'What are the five scopes of the Generative AI Security Scoping Matrix?', back: 'Consumer app, enterprise app, pre-trained models, fine-tuned models, self-trained models.\n\nFrom 1 to 5, you own more and are responsible for more.' },
];

export default items;
