# OpenCode spec for CertSelf

This folder is the OpenCode (V2) counterpart of `.claude/`. It carries the same
specialists and workflows in OpenCode's own format, so the repo can be driven from
either harness. `AGENTS.md` stays the shared contract every harness loads.

## What lives here

| Path | OpenCode concept | Mirrors |
|---|---|---|
| `opencode.json` | project config | — |
| `agents/*.md` | subagent definitions | `.claude/agents/**` |
| `commands/*.md` | slash commands | `.claude/skills/**` |

## How the pieces map

- **Rules** stay in `.claude/rules/*.md`. They are plain Markdown any agent can read,
  and `AGENTS.md` already tells non-Claude tools to open them. The agents here point at
  those same files instead of keeping a second copy, so there is one source of truth.
- **Skills** are discovered by OpenCode automatically from `.claude/skills`
  (compatibility). The `commands/` here expose the same five workflows as
  `/new-track`, `/add-content`, `/craft-round`, `/learner-panel`, `/audit-track`.
- **The Claude workflow script** (`.claude/workflows/aws-tracks-1.js`) uses Claude's own
  multi-agent runtime and is not ported. In OpenCode, orchestration happens through the
  `subagent` tool: launch `subject-researcher`, `question-writer`, `study-writer`,
  `fact-checker` and the learners as the task needs.

## Agents

All are `mode: subagent` and inherit the session model. Pin one by adding
`model: provider/model` (or `provider/model#variant`) to its frontmatter.

| Agent | Role | Writes files |
|---|---|---|
| `engine-engineer` | build plugin, routes, validator, types, storage, tests, deployment | yes |
| `layout-designer` | pages, spacing, type, color, responsive layout | yes |
| `game-ux-designer` | star map, gauge, rounds, results, milestones, controls | yes |
| `subject-researcher` | research a track from official sources | no |
| `question-writer` | original quiz questions | yes |
| `study-writer` | study pages, flashcards, cheat sheet, anti-patterns | yes |
| `fact-checker` | independent check of claims, links, answer keys | no |
| `learner-new`, `learner-intermediate`, `learner-experienced`, `learner-expert` | simulated learners | no |

Permissions enforce the read-only agents: `subject-researcher` and `fact-checker` have
`edit` denied; the four learners also have `shell` denied.

## Commands

`/new-track`, `/add-content`, `/craft-round`, `/learner-panel`, `/audit-track`. Each takes
the same arguments its skill did (`$ARGUMENTS`).