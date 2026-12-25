---
id: overview
title: Domain 3 — Claude Code Configuration & Workflows
sidebar_label: Overview (20%)
---

# Domain 3 — Claude Code Configuration & Workflows

**Exam weight: 20%**

This domain tests your ability to configure Claude Code for team workflows using CLAUDE.md files, Agent Skills, custom slash commands, hooks, and CI/CD integration.

## What this domain tests

| Task Statement | Description |
|---|---|
| 3.1 | Configure CLAUDE.md files with appropriate hierarchy, scoping, and modular organization |
| 3.2 | Create and configure custom slash commands and skills |
| 3.3 | Apply path-specific rules for conditional convention loading |
| 3.4 | Determine when to use plan mode vs direct execution |
| 3.5 | Apply iterative refinement techniques for progressive improvement |
| 3.6 | Integrate Claude Code into CI/CD pipelines |

## CLAUDE.md — the persistent project context

CLAUDE.md is a markdown file that Claude Code reads automatically at the start of every session. It functions as a "tech lead in a file" — encoding institutional knowledge that applies to every interaction.

### The levels are combined

| Level | File | Loads |
|---|---|---|
| User | `~/.claude/CLAUDE.md` | At launch, in every project |
| Project | `CLAUDE.md` or `.claude/CLAUDE.md` | At launch |
| Subdirectory | `frontend/CLAUDE.md` | When Claude works with files there |

No file replaces another. If two rules conflict, Claude may follow either one, so keep them consistent.

**Example: monorepo structure**

```
/project/
  CLAUDE.md              ← shared rules: git conventions, PR format, CI commands
  /frontend/
    CLAUDE.md            ← React patterns, component conventions, design system tokens
  /backend/
    CLAUDE.md            ← Python type hints, FastAPI patterns, test structure
```

### What belongs in CLAUDE.md

```markdown
# Project: Payments Platform

## Build commands
- `npm run dev` — start dev server
- `npm test` — run full test suite
- `npm run lint && npm run typecheck` — required before PR

## Architecture
- Services communicate via gRPC, not REST
- All new services must implement health check at /health
- Database: Postgres 15 via Prisma ORM

## Coding standards
- TypeScript strict mode required everywhere
- No `any` types — use `unknown` and type guards
- All async functions must handle errors explicitly

## PR checklist
- [ ] Tests added for new behavior
- [ ] No console.log left in code
- [ ] API changes documented in /docs/api
```

## Plan mode

Plan mode shows Claude's full intended action sequence before any file is modified. It is the human review checkpoint for high-stakes changes.

**When plan mode is required:**

| Scenario | Why |
|---|---|
| Large-scale refactor (10+ files) | Verify scope before execution |
| Database schema migration | Irreversible in production |
| CI/CD deployment | Broad system impact |
| Authentication changes | High-risk, hard to reverse |

```bash
# Invoke plan mode
/plan

# Or with a specific task description
/plan refactor authentication to use JWT across all services
```

Claude shows the plan → you review → approve, modify, or cancel.

## Custom slash commands

Custom slash commands package repeatable multi-step workflows:

```bash
/review-pr     → lint + test coverage + security scan + summarize findings
/add-tests     → explore structure + identify gaps + generate tests + run them
/deploy-staging → build + test + deploy + smoke test + notify team
```

Commands are defined in `.claude/commands/` and can be shared across the team via version control.

## Hooks

Hooks run shell commands at specific points in the Claude Code agent loop:

```json
// .claude/settings.json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "f=$(jq -r '.tool_input.file_path') && npx eslint \"$f\" >&2 || exit 2" }
        ]
      }
    ]
  }
}
```

This hook runs the linter after every edit or write. The edit has already happened, so the hook can't block it. Exit code 2 sends the lint errors to Claude, so that it can fix them.

## Tool access configuration

Three settings do three different jobs:

| Setting | What it does |
|---|---|
| `tools` | Chooses which built-in tools the agent has |
| `allowed_tools` | Pre-approves tools. Unlisted tools still exist |
| `disallowed_tools` | Removes a tool, or denies the calls that match a rule |

```python
# Read-only agent that runs without a person
options = ClaudeAgentOptions(
    tools=["Read", "Glob", "Grep"],
    allowed_tools=["Read", "Glob", "Grep"],
    permission_mode="dontAsk"  # denies anything that would need approval
)

# Development agent with no shell
options = ClaudeAgentOptions(
    allowed_tools=["Read", "Glob", "Grep"],
    disallowed_tools=["Bash"],     # removes Bash
    permission_mode="acceptEdits"  # auto-approves file edits
)
```

**`permissionMode` values to know:**
- `"default"`: calls that need approval go to the user, or to your `canUseTool` callback. With `claude -p`, they are denied unless something approves them
- `"acceptEdits"`: auto-approves file edits in the working directory
- `"dontAsk"`: denies any call that would need approval, which suits locked-down CI

## CI/CD integration

Claude Code in CI pipelines runs automated review on every PR:

```yaml
# .github/workflows/claude-review.yml
- name: Run Claude Code review
  run: |
    claude -p "Review this PR for: security issues, missing tests, \
    architecture violations per CLAUDE.md, and documentation gaps. \
    Output structured JSON with findings array." \
    --output-format json > review.json
```

**Key considerations for CI prompts:**
- Load CLAUDE.md automatically (happens by default)
- Request structured output for downstream processing
- Include specific review criteria, not "review this code"
- Calibrate false positive rate with project-specific examples in CLAUDE.md

## Official documentation

- [Claude Code overview](https://code.claude.com/docs/en/overview)
- [Store instructions and memory (CLAUDE.md)](https://code.claude.com/docs/en/memory)
- [Claude Code permission rules](https://code.claude.com/docs/en/permissions)
- [Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
