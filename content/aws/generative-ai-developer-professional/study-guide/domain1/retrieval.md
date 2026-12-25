---
title: Retrieval
---

# Retrieval

**The rule:** look at the passages that came back before you change the model. If the right passage is missing, no prompt can help.

## Chunking

A chunk is the piece of text that is embedded and found.

| Strategy | Good for |
|---|---|
| Default, about 300 tokens | A first version |
| Fixed size | Control over size and overlap |
| Semantic | Text that changes topic without clear headings |
| Hierarchical | Precise matches that also need the text around them |
| None | Documents that you have already split yourself |

**Hierarchical** chunking searches small child chunks and returns their larger parents. Children can share a parent, so you may get fewer results than you asked for.

## Match the fix to the symptom

| Symptom | Fix |
|---|---|
| Exact codes or names aren't found | Hybrid search |
| Results from the wrong country, product or year | A metadata filter |
| The right chunk is there, but far down the list | A reranker model |
| A question in several parts finds only one of them | Query decomposition |
| Totals and averages are wrong | A knowledge base on structured data, which writes SQL |

A reranker only reorders what the search found. It can't add a chunk that was missed.

**Example.** An assistant gives French staff the Spanish leave rules. The two texts are almost the same, so similarity can't separate them. A country attribute with a filter can. Take the country from the signed-in session, not from the question.

## Permissions

Text that a user may not see must never reach the model. Filter at retrieval by the user's identity. A system prompt that says "don't mention this" is not an access control.

## Official documentation

- [How content chunking works](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html)
- [Configuring queries](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html)
- [Reranker models](https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html)
