---
id: cicd
title: CI/CD integration
sidebar_label: CI/CD integration
---

# CI/CD integration

## GitHub Actions workflow

```yaml
# .github/workflows/claude-review.yml
name: Claude Code PR Review

on:
  pull_request:
    branches: [main, develop]

permissions:
  contents: read
  pull-requests: write

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0  # Full history for diff context

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install Claude Code
        run: npm install -g @anthropic-ai/claude-code

      - name: Run automated review
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
        run: |
          claude -p "Review the changes in this PR against our CLAUDE.md standards.
          Check for: security vulnerabilities, missing tests, architecture violations,
          performance issues, and documentation gaps." \
          --output-format json \
          --json-schema "$(cat review-schema.json)" \
          --max-turns 20 \
          --max-budget-usd 5 \
          > result.json
          jq -e '.structured_output' result.json > review-output.json

      - name: Post review comment
        uses: actions/github-script@v7
        with:
          script: |
            const review = require('./review-output.json');
            const lines = review.blocking_issues.map(
              (i) => `- **${i.severity}** ${i.file}: ${i.issue}`
            );
            const body = lines.length ? lines.join('\n') : 'No blocking issues found.';
            await github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body
            });
```

## Key CI/CD configuration choices

### Choose a permission mode for runs without a person
Nobody can approve a request in CI, so with `-p` a call that needs approval is denied. For a review that only reads, use `dontAsk`, which denies any call that would need approval:
```python
options = ClaudeAgentOptions(
    tools=["Read", "Glob", "Grep"],
    allowed_tools=["Read", "Glob", "Grep"],
    permission_mode="dontAsk"
)
```

`acceptEdits` also runs without questions, but it approves file edits anywhere in the working directory. It doesn't protect production code.

### Limit where Claude can write
For test generation, allow edits in `/tests` only. Claude has no shell here, so pass the list of changed files in:
```bash
git diff --name-only origin/main...HEAD | claude -p "Generate tests for the changed files listed on stdin" \
  --permission-mode dontAsk \
  --allowedTools "Edit(/tests/**)" \
  --disallowedTools "Bash"
```

Pass the rule as a flag in CI. Claude Code ignores `allow` rules in a project's `.claude/settings.json` until someone trusts the folder, and a fresh runner has never been trusted. `deny` rules in that file always apply.

An `Edit` rule covers every built-in tool that edits files, including Write. Use `Edit(...)` and `Read(...)` for paths: Claude Code accepts rules such as `Write(/tests/**)` or `Grep(src/**)`, but never matches them.

Leaving Edit out isn't enough to protect existing files, because Write can overwrite them.

### Use CLAUDE.md for CI-specific context
Add a section to CLAUDE.md that reduces false positives for your codebase:
```markdown
## CI Review — Known safe patterns (do not flag)
- `eval()` in /sandbox/* — reviewed and approved by security team (2026-01-15)
- Dynamic `require()` in /scripts/build.js — build tooling, not production code
- `any` types in /src/legacy/* — migration in progress, tracked in #4521
```

## Structured review output

Save the shape that you want as `review-schema.json` at the root of the repository, and pass it with `--json-schema`:

```json
{
  "type": "object",
  "properties": {
    "blocking_issues": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "file": { "type": "string" },
          "line": { "type": "integer" },
          "severity": { "type": "string", "enum": ["critical", "high", "medium"] },
          "issue": { "type": "string" },
          "suggestion": { "type": "string" }
        },
        "required": ["file", "severity", "issue"]
      }
    },
    "approved": { "type": "boolean" }
  },
  "required": ["blocking_issues", "approved"]
}
```

With `--output-format json`, the findings are in the `structured_output` field, next to details such as the session ID. The field is missing when a run ends without valid output, so check for it. In the workflow above, `jq -e` stops the job in that case.

## Limits and instructions for a run

| Flag | What it does |
|---|---|
| `--max-turns` | Limits the number of turns. Only with `-p`. |
| `--max-budget-usd` | Stops when the estimated cost reaches the amount. Only with `-p`. The final cost can be higher, so leave some room. |
| `--append-system-prompt` | Adds your text to the default system prompt. |
| `--system-prompt` | Replaces the whole default system prompt. |

Use `--append-system-prompt` for extra rules. `--system-prompt` also removes the instructions that make Claude Code good at coding work.

## Instructions for reviews only

`REVIEW.md` tailors automated Code Review: what to flag, how serious it is, and what to skip. Put it at the root of the repository, merge it, and protect the default branch. CLAUDE.md is for rules that also matter in everyday sessions, because it loads in all of them.

## Official documentation
- [Claude Code overview](https://code.claude.com/docs/en/overview)
- [Claude Code permission rules](https://code.claude.com/docs/en/permissions)
- [Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [Claude Code: CLI reference](https://code.claude.com/docs/en/cli-reference)
- [Claude Code: run programmatically](https://code.claude.com/docs/en/headless)
- [Claude Code: customize Code Review](https://code.claude.com/docs/en/code-review-customize)
