# CertSelf

One portal, many certifications. The interface in `src/` knows nothing about any subject. Each certification (a "track") is a folder, `content/<provider>/<track>/`, and that path is also its URL.

## Commands

```
npm run dev                    localhost:3000, drafts included
npm run tracks                 list tracks
npm run new-track -- <provider>/<track> "<Full name>" [--provider-name "Name"] [--kind training] [--accent "#4f959c"] [--short "Name"]
npm run validate [track]       content checks: errors block the build, warnings are the to-do list
npm run check                  typecheck, validate and build: run before pushing
```

## How a page gets its data

`plugins/content.ts` loads the folders. `plugins/catalog.ts` turns them into routes, and hands each page in `src/routes/` its data as props. The study guides go through the Docusaurus docs plugin, with one sidebar per track. `src/lib/catalog.ts` has the light list of every track that all pages share, so keep banks and long text out of it.

## Rules for the code

- Subject facts never go in `src/`. If a component needs one, add a field to `src/lib/types.ts` and read it with `useTrack()`.
- Portal facts (name, links, disclaimer) live in `src/lib/site.ts`.
- Counts are always computed, never typed into copy.
- Labels such as "Domain" or "Mock exam" come from `labels`.

## Rules for the design

The site should feel calm: elegant and minimal, never pressuring.

- Colors, lines and shadows are tokens in `src/css/custom.css`. Never write hex values in components. A track sets only its accent, and it should be muted.
- Whitespace separates things before lines do, and lines before boxes. One primary button per view.
- Motion is slow and rare. Nothing pulses, blinks or counts streaks.
- Results are kind and plain: "Not at the 72% pass line yet", never "Failed". Below the line is amber, not red.
- Check light, dark and a 390px phone.

## Rules for the content

Questions:

- One concept each. Every option is plausible to someone who half knows the topic, and at least one wrong option is a listed anti-pattern.
- `explanation` says why the right answer is right and why the best wrong answer is not.
- `correct` is 0-based. Use an array for "choose N" questions. The interface adds "(Choose N.)".
- Levels with `scenario: true` need a two- or three-sentence scenario containing the constraint that decides the answer. Other levels must not have one.
- Avoid naming options by letter in explanations: it breaks when options move.
- `refs` point to the specific official page that supports the answer.
- Write original questions. Never use recalled or leaked exam questions.

Flashcards: one question on the front; the direct answer on the first line of the back, detail after a blank line, six lines at most.

Cheat sheet: the rule first, then exceptions. Reuse existing tags.

Anti-patterns: the title is a gerund ("Storing keys on an instance"). `why` names the failure and what you would see. `correct` is a concrete action. `examTip` describes the wording that gives it away.
