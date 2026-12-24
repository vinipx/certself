---
description: Have simulated learners (new, intermediate, experienced, expert) try questions blind, react to a page or screen, or say what content they want next
argument-hint: "<provider/track> <paper|page|ideas> [filters, page path or screenshots] [who:new,expert]"
---

Run the learner panel on `$ARGUMENTS`.

The user asking for this is the go-ahead to start the learner agents. Run the ones named in `who:`, or all four. Start them in parallel, and don't tell one what another said.

## paper: try questions blind

1. Write the paper to a file, with at most 12 questions:
   `mkdir -p .panel && npm run -s paper -- <track> --count 10 > .panel/paper.md`
   Filters: `--domain`, `--level`, `--ids`, `--last`.
2. Give each learner the absolute path, the name of the certification, and the instruction to take the paper. Add nothing about the answers.
3. Get the key with the same filters and `--key`, and compare the picks yourself.

Read the results like this:

| What you see | What it suggests |
|---|---|
| `learner-new` names a giveaway, and the pick is right | The wording leaks the answer |
| `learner-expert` can defend a second option | Ambiguous: fix before publishing |
| `learner-experienced` picks a sound answer that the key rejects | A constraint is missing |
| `learner-intermediate` finds an option that tempts nobody | A filler option |
| Everyone disagrees with the key | Check the key against the source first |

A right answer from a simulated learner proves nothing: these models already know the subject. Use the reasons, not the scores.

## page: react to a page or screen

Give the path of a study page, or screenshots taken at desktop and 390px. Ask what they would do next as well as what confused them.

## ideas: what to write next

Give each learner the domain names and task topics from `track.ts`, plus the titles already covered. Then merge duplicates and drop what the track already has. Check each remaining idea against the official exam guide before you recommend it.

## Report

Lead with what to fix, worst first: the item, who raised it, the words that caused it, and the smallest edit. Then the ideas. Say that the panel is simulated. Change content only if the user asked for fixes.
