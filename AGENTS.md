# CertSelf

One portal, many certifications, live at certself.com. The interface in `src/` knows nothing about any subject. Each certification (a "track") is a folder, `content/<provider>/<track>/`, and that path is also its URL.

This file is for any coding agent. Claude Code loads it through `CLAUDE.md`.

## Commands

```
npm run dev                    localhost:3000, drafts included
npm run tracks                 list tracks
npm run new-track -- <provider>/<track> "<Full name>" [--provider-name "Name"] [--kind training] [--accent "#4f959c"] [--short "Name"]
npm run validate [track]       content checks: errors block the build, warnings are the to-do list
npm run paper -- <track>       print questions without their answers, to test them blind (--help lists the filters)
npm run check                  typecheck, tests, validate and build: run before pushing
```

## Map

| Area | Files | Rules to read before changing it |
|---|---|---|
| Layout | `src/css/`, `src/routes/`, `src/theme/`, page components | `.claude/rules/layout.md` |
| Gamification | star map, gauge, quiz, mock exam, results, milestones, `src/lib/progress.ts` | `.claude/rules/gamification.md` |
| Engine | `plugins/`, `scripts/`, `src/lib/`, configuration, workflows | `.claude/rules/engine.md` |
| Content | `content/`, `templates/` | `.claude/rules/content.md` |

Claude Code loads the matching rules by itself when it opens a file in that area. Other tools: open the file in the last column first.

## Rules that hold everywhere

- Subject facts never go in `src/`, and design never goes in `content/`. A track sets only its `accent`.
- Counts are computed, never typed into copy.
- Progress stays in the visitor's browser. No accounts, analytics or network calls without the owner's decision.
- Readiness must stay honest. Never make a score look better than the evidence behind it.
- Never use recalled or leaked exam questions, whatever the source calls them.
- Facts about an exam come from its official pages, opened now, not from memory.
- Copy is plain, kind and short. No streaks, countdown pressure or guilt.
- Don't add a dependency when a few lines of code or CSS will do.

## Working here

- Work on a branch and open a pull request. Merging to `main` publishes the site, so the owner merges.
- New tracks keep `draft: true` until the owner removes it.
- Look at interface changes in a real browser: light, dark, a 390px phone, and reduced motion.
- Done means `npm run check` passes and you have said what you did not test.
