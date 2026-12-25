---
title: Preparing data and storing vectors
---

# Preparing data and storing vectors

**The rule:** fix data before it is embedded. Every later step trusts what is in the index.

## Check and convert

| Need | Use |
|---|---|
| Rules such as "price is not empty" in a pipeline | AWS Glue Data Quality |
| Fields from documents, images, audio and video | Amazon Bedrock Data Automation |
| Text from speech, with special names | Amazon Transcribe with a custom vocabulary |
| Personal data found in text and removed | Amazon Comprehend |
| Tables and diagrams inside PDF files | An advanced parser for the knowledge base |

The default parser reads only text. If tables come back broken, change the parser before you touch anything else.

## Choose a vector store

| Situation | Look at |
|---|---|
| Very many vectors, few queries | Amazon S3 Vectors |
| High query rates, very low latency, aggregations | Amazon OpenSearch |
| The application data is already in PostgreSQL | Amazon Aurora with pgvector |

## Changing the embedding model

Vectors from different models can't be compared, even when they have the same length. A new embedding model means embedding every document again. Build the new index next to the old one, compare them, and then switch.

## Keep it current

- A **sync** looks through the data source and indexes what changed.
- **Direct ingestion** adds, updates or deletes chosen documents at once. With an S3 source, change the file in S3 as well, or the next sync can undo your change.

## Official documentation

- [Parsing options](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html)
- [Direct ingestion](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-direct-ingestion.html)
- [Choosing a vector database for RAG](https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-an-aws-vector-database-for-rag-use-cases/introduction.html)
