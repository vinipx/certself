---
paths:
  - "plugins/**"
  - "scripts/**"
  - "src/lib/**"
  - "tests/**"
  - "docusaurus.config.ts"
  - "sidebars.ts"
  - "package.json"
  - ".github/workflows/**"
---

# Engine

## How a page gets its data

`plugins/content.ts` loads the folders. `plugins/catalog.ts` turns them into routes, and hands each page in `src/routes/` its data as props. The study guides go through the Docusaurus docs plugin, with one sidebar per track.

`src/lib/catalog.ts` has the light list of every track that all pages share, so keep banks and long text out of it: every page downloads it.

## Rules

- `src/lib/types.ts` is the contract with content. If a component needs a subject fact, add a field there and read it with `useTrack()`.
- New fields are optional, or every existing track and `templates/track/` gets them in the same change.
- Portal facts (name, links, disclaimer) live in `src/lib/site.ts`.
- Labels such as "Domain" or "Mock exam" come from `labels`. Training tracks use other words.
- `src/lib/shared.ts` is used by the browser, the build and the validator: no browser or Node code there.
- Pages render on the server first. Read storage, the window and dates only after hydration.
- A new top-level page goes in the validator's `reserved` list, so no provider can take its URL.
- If a rule about content can be checked by code, add it to `scripts/validate.mjs`. An error means the page would be wrong or broken. A warning means unfinished.

## Saved progress is a promise

Visitors have progress under `certself-progress-1`. Changing its shape, a question id, a domain id or a track's folder name can lose or corrupt it. Read the old shape as well as the new one, and add a test with old data.

## Before you finish

Run `npm run check`. When you change routes or loading, also try a draft track, a training track and a track with an empty bank. Merging to `main` deploys.
