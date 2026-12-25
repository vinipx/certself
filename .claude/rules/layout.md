---
paths:
  - "src/css/**"
  - "src/routes/**"
  - "src/components/**"
  - "src/theme/**"
  - "src/pages/**"
---

# Layout and visual design

The site is a quiet night sky: elegant, technical and never pressuring. If it starts to look like a dashboard, a toy or a landing page, it has drifted.

## Color and type

- Colors, lines and shadows are tokens in `src/css/custom.css`. Never write hex values in components. A new token needs a light and a dark value, unless it belongs to the band.
- A track sets only `accent`, a muted color for the dot beside its name.
- Space is near-black and neutral, with no glow or gradient behind it. What the learner has lit is the brightest color in the sky.
- Dark is the default theme. Light gets the same care.
- Type is Manrope, with DM Mono for code. Weight stays light: hierarchy comes from size and space.
- Text needs 4.5:1 contrast, large text and icons 3:1. Color is never the only signal.

## Structure

- The night band (`.band` with `<Sky />`) is dark in both themes and holds one thing: where you stand. Reading and question pages stay plain.
- Certifications are cards on the home page (`CertCard`) and rows in lists (`CertRow`). Each shows its own constellation: one star per domain, larger when it counts more, filled only by real progress. Never decorate it with anything untrue.
- Whitespace separates things before lines do, and lines before boxes. One primary button per view.
- Pages of a track use `PageShell`. Look for an existing component before adding one.
- Grids follow the number of items. Tracks have different numbers of domains, so try four, five and eight.
- Long names must wrap: check the longest track and domain names.

## Motion

- Motion lives in the sky: faint shimmer, passing satellites, stars that light up once. It respects reduced motion and the "Pause sky" button, and never runs behind text people read at length. Nothing flashes.
- The coffee link in the navbar is white, with small stars rising slowly from the cup. It is the only thing outside the sky that keeps moving.
- Animate `transform` and `opacity`. Canvas work stays at 30fps and rests when off screen.

## Before you finish

Check light, dark, a 390px phone with no sideways scrolling, keyboard focus, and reduced motion. For a new look, show the owner two to four real screenshots, desktop and phone, before you build it out.
