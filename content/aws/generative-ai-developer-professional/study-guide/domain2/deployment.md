---
title: Deploying models
---

# Deploying models

**The rule:** start with on-demand inference in Amazon Bedrock. Move away only when traffic, hardware or data rules give you a reason.

## On Amazon Bedrock

| Need | Use |
|---|---|
| Unsteady traffic, someone is waiting | On-demand |
| A large job that nobody waits for | Batch inference, from S3 to S3 |
| Reserved capacity for critical work | The Reserved tier or Provisioned Throughput, where supported |

## On Amazon SageMaker AI

| Need | Use |
|---|---|
| Steady traffic and quick answers | Real-time endpoint |
| Large inputs or slow requests in a queue | Asynchronous Inference |
| Long idle periods, and a start that takes minutes is fine | Inference components that scale to zero |
| A model too large for one GPU | A large model inference container that splits it |

Serverless Inference has no GPUs, so it rarely suits a large language model.

**Example.** An open model is used for four hours a day. Auto scaling with a minimum of one still pays for a GPU all night. Scaling to zero stops that cost, but requests fail for several minutes until an instance is ready.

## Outside a Region

- **AWS Outposts** puts AWS hardware in your building. Choose it when data may not leave.
- **AWS Wavelength** puts compute in a mobile operator's network, for low delay on phones.

A VPN protects the route to a Region. It doesn't change where the data is processed.

## Official documentation

- [Scaling an endpoint to zero](https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html)
- [Large model inference](https://docs.aws.amazon.com/sagemaker/latest/dg/large-model-inference.html)
- [Batch inference](https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html)
