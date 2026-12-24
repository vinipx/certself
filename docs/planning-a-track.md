# Planning a track

A track has three layers. Only the middle and bottom ones change from one subject to the next.

| Layer | What it holds | Where |
|---|---|---|
| Engine | Pages, quiz, timed mock, scoring, design | `src/`, `plugins/` |
| Blueprint | Format, weights, levels, topics, study plan, color | `track.ts` |
| Content | Questions, cards, mistakes, study pages | the rest of the track folder |

## The blueprint

Answer these before writing any content. Each answer is a field in `track.ts`.

| Decide | CCA Foundations | AWS SAA-C03 | Internal training |
|---|---|---|---|
| Kind | certification | certification | training |
| Assessment | 60 questions, 120 min | 65 questions, 130 min | whatever you set |
| Pass mark | 720 of 1,000 | 720 of 1,000 | e.g. 80% |
| Domains | 5 | 4 | your modules |
| Question types | one answer | one answer, or choose N | either |
| Levels | 4 | 3 | often 2 or 3 |
| Deciding idea | Code enforces, prompts guide | Find the deciding constraint | Your core principle |

`kind: 'training'` changes the vocabulary: domains become modules, the mock exam becomes an assessment, and anti-patterns become common mistakes. Override any word with `labels`.

The mock uses one flat pass percentage. Real exams often scale their scores, so treat it as a readiness signal, not a predicted result.

## The content

Every item names its domain, which drives the filters, the weighting and the results breakdown.

| Piece | Job | Suggested first target |
|---|---|---|
| Study pages | Teach it | One per domain, then one per hard topic |
| Common mistakes | Show the traps | 2 or 3 per domain |
| Flashcards | Make it stick | 8 to 10 per domain |
| Cheat sheet | Last review | 4 to 6 per domain |
| Questions | Prove it | Three times the length of the real exam |

Three times the exam length means someone can take a few mocks without seeing mostly the same questions.

## Order of work

1. **Read the official guide.** Copy the numbers from the source and record the exam version and the date you checked.
2. **Fill in the blueprint.**
3. **Write the study pages** around the official task statements, in your own words.
4. **Write the common mistakes.** They become the wrong options in your questions.
5. **Write questions**, heaviest domain first.
6. **Add flashcards and cheat sheet entries** for whatever people get wrong.
7. **Validate and publish.** `npm run validate <track>` shows what is broken and which domains are short.
8. **Re-check twice a year.** Validation warns you when a track's date is over 180 days old.

## Adapting it to other subjects

| Subject | Domains become | Scenarios become | Watch out for |
|---|---|---|---|
| Cloud certifications | Official exam domains | A business case with one constraint | Exam versions change |
| Programming language or framework | Fundamentals, idioms, testing, performance | A code review | Pin the language version |
| Hands-on exams, such as CKA | Official domains | A broken system to fix | A quiz can't replace lab practice |
| Security or compliance | Policies or controls | An incident | Have the policy owner approve answers |
| Team onboarding | Systems, tools, ways of working | A ticket or an on-call page | Keep internal content off public hosting |

## What it doesn't do

- Drag-and-drop, matching, typed answers or live labs
- Accounts: progress is saved in one browser and does not follow people to another device
- Partial credit: a "choose N" question needs every right option
