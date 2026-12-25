import type { AntiPattern } from '@site/src/lib/types';

const items: AntiPattern[] = [
  // Domain 1
  { id: 1, domain: 1, title: 'Using ML where a rule is enough', why: 'A model gives a likely answer, not an exact one. You would see small errors in something that should always be right, such as tax.', correct: 'Write the rule in code when the rule is known.', examTip: '"Exact", "fixed rates" and "always the same" point away from ML.' },
  { id: 2, domain: 1, title: 'Trusting accuracy when one class is rare', why: 'A model that never finds fraud can still be 99.9% accurate, because nearly all payments are normal.', correct: 'Look at recall, precision or the F1 score.', examTip: 'A very high accuracy next to a very rare event is a warning sign.' },
  // Domain 2
  { id: 3, domain: 2, title: 'Pre-training a model for a common task', why: 'It costs far more data, time and money than most projects have, and existing models can already do the task.', correct: 'Start with an existing foundation model and a good prompt.', examTip: '"Small budget" or "in a few weeks" rules out training from scratch.' },
  { id: 4, domain: 2, title: 'Sending everything with every request', why: 'You pay for each input token, and material that isn\'t relevant makes answers slower and less focused.', correct: 'Send only what this request needs, and summarize old messages.', examTip: '"Full history", "all documents" and "each request" together point to too much context.' },
  // Domain 3
  { id: 5, domain: 3, title: 'Fine-tuning to teach facts that change', why: 'The model is out of date as soon as the facts change, and it can\'t reliably say where an answer came from.', correct: 'Use RAG, and update the documents.', examTip: '"Changes every week" and "show the source" point to RAG.' },
  { id: 6, domain: 3, title: 'Fine-tuning before improving the prompt', why: 'You spend time and money on training when a few clear instructions and examples may have been enough.', correct: 'Improve the prompt first. Fine-tune when good prompts fall short.', examTip: 'Check what has been tried. If the prompt is one line, start there.' },
  { id: 7, domain: 3, title: 'Judging meaning by matching words', why: 'ROUGE and BLEU count matching words, so a good summary in other words gets a low score.', correct: 'Use BERTScore, a judge model or people.', examTip: '"Same meaning, different words" points to BERTScore.' },
  // Domain 4
  { id: 8, domain: 4, title: 'Trusting the average when checking for bias', why: 'A good overall score can hide poor results for a small group.', correct: 'Measure results for each group separately.', examTip: '"Overall accuracy" next to a group of people points to subgroup analysis.' },
  { id: 9, domain: 4, title: 'Choosing the largest model by default', why: 'It costs more, is often slower and uses more energy, even when a smaller one does the job.', correct: 'Choose the smallest model that meets the need.', examTip: '"Equally well" or "good enough" is a hint to pick the smaller model.' },
  // Domain 5
  { id: 10, domain: 5, title: 'Relying on the prompt for security', why: 'A prompt injection can make a model ignore its instructions, and then nothing else stops it.', correct: 'Enforce limits outside the model, with IAM, Guardrails or Policy in AgentCore.', examTip: '"Even if someone tricks the agent" rules out the system prompt.' },
  { id: 11, domain: 5, title: 'Giving an AI application administrator access', why: 'If the application is tricked, the attacker gets everything it can reach.', correct: 'Use an IAM role with only the permissions it needs.', examTip: '"So that nothing gets blocked" is the tempting reason. Look for least privilege.' },
  { id: 12, domain: 5, title: 'Expecting CloudTrail to keep the conversation', why: 'It records who called the model and when. A review of what was said finds no text.', correct: 'Turn on model invocation logging in Amazon Bedrock.', examTip: '"Full prompts and answers" points to invocation logging. "Who made the call" points to CloudTrail.' },
];

export default items;
