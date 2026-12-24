---
title: Contribute
description: How to add questions, flashcards or a whole certification to CertSelf.
hide_table_of_contents: true
---

# Contribute

Every certification is one folder: `content/<provider>/<track>/`. You can add content without touching any interface code.

| To add | Edit |
|---|---|
| A question | `questions.ts` |
| A flashcard | `flashcards.ts` |
| A cheat sheet entry | `cheatsheet.ts` |
| A tempting wrong answer | `antipatterns.ts` |
| A study page | `study-guide/`, then list it in `track.ts` |
| A new certification | `npm run new-track` |

Run `npm run validate` before you open a pull request. It names the exact item that needs fixing.

Write original questions. Never submit questions remembered from a real exam: it breaks the candidate agreement and can cost you the certification.
