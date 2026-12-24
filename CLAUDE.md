@AGENTS.md

# Claude Code

The rules for each area are in `.claude/rules/` and load when you Read a matching file. Editing with shell commands skips that, so Read a file in the area first.

## Which specialist to use

Do small changes yourself. Use an agent when the work fits one area and is big enough to need its own context, or when a fresh pair of eyes is the point. When you hand work over, give the track, the files, the goal and what is out of scope.

| Agent | Use it for |
|---|---|
| `layout-designer` | Pages, spacing, type, color, responsive behavior, design options |
| `game-ux-designer` | Star map, gauge, rounds, results, milestones, filters and other controls |
| `engine-engineer` | Build plugin, routes, validator, types, storage, tests, deployment |
| `subject-researcher` | What the official sources say, and what the track is missing |
| `question-writer` | Questions |
| `study-writer` | Study pages, flashcards, cheat sheet, anti-patterns |
| `fact-checker` | Independent check of claims, links and answer keys |
| `learner-new`, `learner-intermediate`, `learner-experienced`, `learner-expert` | How content or a screen lands with that kind of person, and what they would want next |

## Skills

| Skill | What it does |
|---|---|
| `/new-track` | Creates a track from an official guide |
| `/add-content` | Adds a few items to a bank |
| `/craft-round` | Researches, writes, blind-tests and fact-checks a set of questions |
| `/learner-panel` | Runs the four learners on questions, a page, or screenshots |
| `/audit-track` | Re-checks a track's facts, links and questions |

The four learners cost four agent runs, so start with one or two unless the user asks for the panel. They are simulations: they find confusing wording and giveaways, but they are not evidence about real people, and their scores never set a question's level or a pass rate.

Whoever wrote something does not get to check it. Send questions to `fact-checker` without telling it which answer you expect it to confirm.
