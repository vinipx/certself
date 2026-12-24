---
paths:
  - "content/**"
  - "templates/**"
---

# Content

Read the track's `track.ts` first: it has the domains, weights, levels and the date its facts were last checked.

## Facts and sources

- Open the official page before you cite it. If you can't open it, don't cite it.
- `refs` point to the specific official page that supports the answer, not a landing page.
- If official pages disagree or don't say, report it. Don't pick the likely one.
- Set `verifiedOn` only on the day the whole of `track.ts` was checked against the source.
- Write original questions. Never use, search for or paraphrase recalled or leaked exam questions. "Dumps" sites are off limits, even as inspiration.

## Questions

- One concept each. Every option is plausible to someone who half knows the topic, and at least one wrong option is a listed anti-pattern.
- Options match in length, grammar and detail. The right one must not be the longest or the only careful one.
- `explanation` says why the right answer is right and why the best wrong answer is not.
- `correct` is 0-based. Use an array for "choose N" questions. The interface adds "(Choose N.)".
- Levels with `scenario: true` need a two- or three-sentence scenario containing the constraint that decides the answer. Other levels must not have one.
- Avoid naming options by letter in explanations: it breaks when options move.
- Spread the right answers evenly over the positions.
- Saved answers point to question ids. New ids continue from the highest one, and the id of a deleted question is never reused. If an edit changes what a question tests, give it a new id.

## Everything else

- **Flashcards:** one question on the front. The direct answer is on the first line of the back, with detail after a blank line, six lines at most.
- **Cheat sheet:** the rule first, then exceptions. Reuse existing tags.
- **Anti-patterns:** the title is a gerund ("Storing keys on an instance"). `why` names the failure and what you would see. `correct` is a concrete action. `examTip` describes the wording that gives it away.
- **Study pages:** in your own words, around the official task statements. Explain a term where it first appears. List new pages in `track.ts`.

Run `npm run validate <track>` when you finish.
