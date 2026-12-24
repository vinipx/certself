---
description: Re-check a track's facts, links and question quality
argument-hint: "<provider/track>"
---

Audit `$ARGUMENTS`. Report first, and change files only after the user agrees.

1. Compare every fact in `track.ts` with the current official guide: version, format, weights, pass mark.
2. Open every distinct URL in `refs` and `resources`. List dead links, redirects, and pages that no longer support the claim.
3. Print the questions without answers (`npm run paper -- <track>`), answer them, then compare with `--key`. List any with two defensible answers. For a large bank, take one domain at a time.
4. Run `npm run validate <id>` and include its warnings.

Order the findings by how badly each would mislead a learner.
