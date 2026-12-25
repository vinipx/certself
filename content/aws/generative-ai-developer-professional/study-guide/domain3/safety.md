---
title: Guardrails and prompt attacks
---

# Guardrails and prompt attacks

**The rule:** match the policy to the problem. Each part of a guardrail catches one kind of thing.

## Which guardrail policy

| Problem | Policy |
|---|---|
| Hate, violence, insults, prompt attacks | Content filters |
| A subject that the assistant must not discuss | Denied topics |
| Exact words, such as a competitor's name | Word filters |
| Names, card numbers, your own ID format | Sensitive information filters |
| Claims that the source text doesn't support | Contextual grounding check |
| Rules that can be written as logic | Automated Reasoning checks |

## Details that decide questions

- **Streaming:** in asynchronous mode, text reaches the user before the scan ends, and masking isn't supported. Synchronous mode checks first and adds a short delay.
- **InvokeModel:** mark the user's input with tags. Without them, prompt attacks aren't filtered.
- **Tools:** guardrail filters don't look at the inputs of tool calls or at tool results. Check that text yourself, for example with `ApplyGuardrail`.
- **Any model:** `ApplyGuardrail` checks text without calling a model, so it also protects models outside Bedrock.

## Prompt attacks

A **jailbreak** tries to get past the safety training of the model. **Prompt injection** tries to replace your instructions. It is *indirect* when the attack hides in a web page or document that the model reads.

No filter catches everything. Limit what a successful attack can do:

1. Treat text from outside as untrusted, and check it.
2. Give each tool the fewest permissions it needs.
3. Check tool inputs with a policy or with code.
4. Escape the output of the model before a browser shows it.

## Official documentation

- [Detecting prompt attacks](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html)
- [Guardrails with streaming](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-streaming.html)
- [Sensitive information filters](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html)
