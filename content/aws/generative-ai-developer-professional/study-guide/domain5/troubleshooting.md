---
title: Troubleshooting
---

# Troubleshooting

**The rule:** find the step that failed before you change anything.

## A wrong answer

1. Was the right passage retrieved? If not, look at the sync, chunking, filters and search type.
2. Was it far down the list? Add a reranker.
3. Was it first, and the answer still wrong? Work on the prompt, and add a grounding check.
4. Is the passage itself wrong? Fix the source.

## Clues in the pattern

| What you see | Look at |
|---|---|
| New topics fail, old ones work | Failed or missing sync jobs |
| The end of long documents is missing | Input that is cut before the call |
| Broken tables | The parser |
| Everything got worse at once | A change to the prompt, model or embedding model |
| JSON fails now and then | Structured outputs |

**Example.** Summaries of long reports skip the last chapters, with no error. The application cuts the text before it calls the model, so a better prompt can't help. Summarize each section and then combine the summaries.

## An error message

Read the type first. `ValidationException` means that the request is wrong, and a retry fails again. `ThrottlingException` means that you went over a quota, and a retry with backoff can work. See the table in [Integration patterns](../domain2/integration.md).

## Official documentation

- [Bedrock API error codes](https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html)
- [Syncing a data source](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html)
- [Counting tokens](https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html)
