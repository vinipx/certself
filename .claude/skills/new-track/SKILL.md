---
description: Create a study track from an official exam guide or a training outline
argument-hint: "<provider/track> <url or file with the official guide>"
---

Create a track for `$ARGUMENTS`. Read `.claude/rules/content.md` and `docs/planning-a-track.md` first.

1. **Read the source.** Get these from the official guide, not from memory: exam code, number of questions, duration, pass mark, question formats, every domain with its weight, every task statement. If the guide leaves one out, find it on another official page. If you still can't, leave the TODO and say so.
2. **Check the version.** Confirm that this is the current exam and whether a successor or retirement date is announced.
3. **Scaffold.** `npm run new-track -- <provider>/<track> "<Full name>"`, plus `--provider-name` for a new provider and `--kind training` if there is no external exam.
4. **Fill in `track.ts`.** Weights must add up to 100. Set `verifiedOn` to today only if you checked the source today.
5. **Write the study pages.** One `study-guide/domainN/overview.md` per domain, with the task statements in your own words. Split a domain into more pages when it needs them, and list each page in `track.ts`.
6. **Write the anti-patterns before the questions.** They become your distractors.
7. **Seed the banks.** For each domain, at least 3 questions, 3 flashcards, 1 cheat sheet entry and 1 anti-pattern.
8. **Check.** Run `npm run validate <id>` and `npm run check`, and fix what they report.

Leave `draft: true` in place: the user decides when to publish.

Finish by reporting the facts you could not confirm, and how many questions each domain still needs for a full mock.
