---
description: Add a few questions, flashcards, cheat sheet entries or anti-patterns to a track. For a tested set of questions, use craft-round
argument-hint: "<provider/track> <question|flashcard|cheatsheet|antipattern> [count] [domain:N] [level:id] [topic:...]"
---

Add content for `$ARGUMENTS`. Read `.claude/rules/content.md` first: it has the quality rules.

1. Read `content/<id>/track.ts` for the domains and levels, then the whole bank you are adding to.
2. If no domain is given, run `npm run validate <id>` and pick the domain furthest from its quota.
3. Look for near-duplicates of the topic. Don't write a second version of an existing item.
4. Check every fact on the official page you will cite in `refs`. If you can't open the page, don't cite it.
5. Append the items. New ids continue from the highest one.
6. Vary the position of the right answer.
7. Run `npm run validate <id>` and `npm run typecheck`.

Report the new ids, their domains and levels, and the sources.
