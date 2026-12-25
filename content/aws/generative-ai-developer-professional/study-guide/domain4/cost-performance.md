---
title: Cost and performance
---

# Cost and performance

**The rule:** the cheapest call is the one you don't make. After that, send fewer tokens, and only then look for a better price.

## Three kinds of cache

| Cache | Reuses | Still calls the model? |
|---|---|---|
| Exact match | An answer to the same text | No |
| Semantic | An answer to a question with the same meaning | No |
| Prompt caching | The processed start of a prompt | Yes, at a lower price for the cached part |

- **Prompt caching** works only while the start stays exactly the same. *Explicit* caching uses checkpoints that you set. Some models also cache by themselves, and neither kind guarantees a hit. Put the instructions and documents first and the question last.
- **Semantic caching** needs a tested threshold. Too low, and people get the answer to another question. Don't share a cache where answers depend on the user.

## Fewer tokens

- Send the recent turns of a conversation in full, and a summary of the older ones.
- Set `max_tokens` close to the length you expect. Bedrock takes the full value off your quota when a request starts, so a high value causes throttling even when answers are short.
- `CountTokens` shows the size of a prompt before you send it, at no charge.

## Less waiting

- Stream, so that the first words arrive early.
- Send independent requests in parallel.
- For large vector collections, use an approximate index such as HNSW. Exact search compares every vector.

## Who spends what

Create an **application inference profile** for each application, tag it, and activate the tag for cost allocation. Then Cost Explorer can split the bill. If each application has its own IAM role, you can also split the cost by role.

## Official documentation

- [Prompt caching](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html)
- [How tokens are counted](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html)
- [Semantic caching](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching.html)
