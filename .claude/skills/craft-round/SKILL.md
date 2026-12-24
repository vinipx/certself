---
description: Create a tested set of new questions for a track, from research through writing, a blind try by simulated learners, and an independent fact check
argument-hint: "<provider/track> [count, default 10] [domain:N] [level:id] [topic:...]"
---

Create a round of new questions for `$ARGUMENTS`. For one to three questions, `/add-content` is enough.

There is no separate quiz file: quizzes and mock exams draw from the track's question bank, so a round is a balanced set added to `questions.ts`.

The user asking for this is the go-ahead to use the agents below. Pass each one the results it needs, not the whole history.

1. **Plan.** Run `npm run validate <track>`. Without a domain, choose the ones furthest from what a full mock needs. Decide how many questions go to each domain and level. Work in sets of at most 10.
2. **Research.** `subject-researcher` covers the chosen domains. If it can't confirm a fact, no question uses it. When the topics feel obvious, ask one learner for ideas first: `learner-intermediate` for mix-ups, `learner-experienced` for scenarios.
3. **Write.** `question-writer` gets the notes, the plan and the ids to continue from.
4. **Try it blind.** Write the new questions to `.panel/paper.md` with `npm run -s paper -- <track> --ids ...`, then have `learner-new` look for giveaways and `learner-expert` for ambiguity. Compare with the key yourself.
5. **Check.** `fact-checker` gets the track and the ids, and nothing about what the others found.
6. **Fix.** `question-writer` revises what steps 4 and 5 raised. A question whose key was wrong or ambiguous goes back to `fact-checker`. If it fails twice, delete it and don't reuse its id.
7. **Finish.** Run `npm run validate <track>` and `npm run check`.

Report the new ids by domain and level, their sources, what was changed or dropped and why, and how far each domain still is from a full mock. Don't publish: open a pull request if the user asked for one.
