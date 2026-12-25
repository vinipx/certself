---
title: Customizing and evaluating models
---

# Customizing and evaluating models

## From cheapest to most expensive

| Approach | Changes the model? | Fits |
|---|---|---|
| Prompt engineering | No | Almost always the first thing to try |
| RAG | No | The model needs your facts |
| Fine-tuning | Yes | The model needs your style or a narrow skill |
| Pre-training | Creates a new model | Very rare: huge amounts of data, time and money |

This is the usual order, not a price list. The real cost depends on the model and on how much you use it.

## Ways to train

- **Pre-training** builds a foundation model from very large amounts of unlabeled data.
- **Continued pre-training** gives an existing model more unlabeled text, so that it learns the language of a field. The exam guide calls it continuous pre-training. It is an idea to know: the current Bedrock guide doesn't list it as a method.
- **Fine-tuning** uses labeled examples to improve one task. With **instruction tuning**, the examples are instructions with good answers.
- **Reinforcement learning from human feedback (RLHF)** uses people's judgments of answers to steer the model.
- **Distillation** uses a large "teacher" model to train a smaller "student". The student is faster and cheaper for that task.
- **Transfer learning** is the general idea: start with what a model already knows and adapt it.

Good training data matters more than a lot of it. It should be correct, representative and allowed to be used.

## Measuring quality

| Method | Good for |
|---|---|
| ROUGE | Summaries: how many words overlap with a reference |
| BLEU | Translations: how closely the words match a reference |
| BERTScore | Comparing meaning when the words differ |
| LLM-as-a-judge | Scoring many open-ended answers |
| Human evaluation | Taste, tone and expert judgment |
| Benchmark datasets | Comparing models on the same tasks |

**Amazon Bedrock evaluations** can run automatic, judge-based and human evaluations.

For **RAG**, check the two parts separately. Did it find the right passages? Did it use them well? For **agents**, check if the task got done.

Then ask if the business is better off: task completion rate, user satisfaction and cost per interaction.

## Official documentation

- [Customizing models in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html)
- [RAG compared with fine-tuning](https://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/rag-vs-fine-tuning.html)
- [Bedrock evaluations](https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html)
- [Amazon Bedrock FAQs](https://aws.amazon.com/bedrock/faqs/)
- [RLHF](https://aws.amazon.com/what-is/reinforcement-learning-from-human-feedback/)
- [Accuracy metrics](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-accuracy-evaluation.html)
