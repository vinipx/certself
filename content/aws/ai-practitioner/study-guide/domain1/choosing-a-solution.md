---
title: Choosing a solution
---

# Choosing a solution

## Do you need ML at all?

If you can write the rule, write the rule. Tax rates and shipping fees need an exact answer every time, and a model only gives a likely one. ML helps when the rules are too many or too fuzzy to write down, or when the work is too much for people.

## Which technique

| You want to | Technique |
|---|---|
| Predict a number, such as a price | Regression |
| Choose a category, such as spam or not spam | Classification |
| Find groups that nobody has labeled | Clustering |

If a regulator needs to know why a decision was made, a simple model that people can follow may be better than a foundation model.

## Which AWS service

| Job | Service |
|---|---|
| Find sentiment, names and key phrases in text | Amazon Comprehend |
| Turn speech into text | Amazon Transcribe |
| Turn text into speech | Amazon Polly |
| Translate text | Amazon Translate |
| Build a voice or text chatbot | Amazon Lex |
| Read text, forms and tables in scanned documents | Amazon Textract |
| Recognize objects and faces in images and video | Amazon Rekognition |
| Recommend products or videos | Amazon Personalize |
| Build, train and deploy your own model | Amazon SageMaker AI |

## Which type of inference

These are the options in SageMaker AI:

| Type | Fits |
|---|---|
| Real-time | Steady traffic that needs an answer right away |
| Serverless | Traffic that comes and goes, when a slower first response is fine |
| Asynchronous | Large inputs or long processing, placed in a queue |
| Batch transform | A whole dataset at once, with no endpoint left running |

## Which metric

- **Accuracy:** the share of all predictions that are right. It misleads when one class is rare.
- **Precision:** of the cases that the model flagged, how many were right? Use it when false alarms are costly.
- **Recall:** of the real cases, how many did the model find? Use it when a miss is costly.
- **F1 score:** one number that balances precision and recall.

These say how good the model is. **Business metrics**, such as cost per user and return on investment, say if it was worth building.

## Official documentation

- [Inference options in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)
- [Metrics](https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html)
- [Choosing an algorithm](https://docs.aws.amazon.com/sagemaker/latest/dg/algorithms-choose.html)
