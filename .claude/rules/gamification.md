---
paths:
  - "src/lib/progress.ts"
  - "src/lib/preferences.ts"
  - "tests/progress.test.mjs"
  - "src/components/{StarMap,Sky,Gauge,ProgressView,Readiness,RoundResult,QuizEngine,MockExam,MockHistory,Milestones,Bar,CertRow,CertCard,ReviewCard,QuestionParts,FlashcardDeck,DomainFilter,SampleQuestion}.tsx"
  - "src/routes/{TrackHome,Quiz,Mock,Flashcards,Progress,Home}.tsx"
---

# Gamification, quizzes and controls

The site uses game ideas (stars, rounds, milestones) without cartoons, points or badges for their own sake. Each one must tell the learner something true about what they know. If it only rewards showing up, leave it out.

## How scoring works

`src/lib/progress.ts` keeps answers and mock scores in the visitor's browser and works out everything else from them. `tests/progress.test.mjs` covers the rules, so change both together.

- Mastery of a domain is the share of right answers, scaled down until the learner has answered as many questions as the real exam asks about it. A few lucky answers can't look like mastery.
- Readiness is mastery weighted like the exam. A short question bank says that it caps the score.
- A timed mock draws the hardest level first, then questions the learner hasn't answered. Easier questions only fill gaps, and the page says so.
- Only timed mock exams without feedback along the way count as mock scores.
- Only the latest answer to a question counts.
- Nothing counts streaks, days or time away.

## The two views

The visitor chooses: the star map first, the gauge second. Use `ProgressView`, so both always show the same numbers. Both need a text equivalent for screen readers.

## Rounds and results

- A round is short and has an end. Unseen and missed questions come first.
- The result shows what changed, then one clear next step.
- Results are kind and plain: "Not at the 72% pass line yet", never "Failed". Below the line is amber, not red.
- Celebrate quietly: a star lights up once. No confetti, sound or pop-ups.
- Milestones describe real progress. Add one only if it changes what a learner should do next.

## Controls

- Use real `button`, `input` and `a` elements with visible labels and focus. Touch targets are at least 44px.
- Every control works by keyboard, and results are announced to screen readers.
- An empty result says why it is empty and offers the way back.
- Ask before throwing away a mock exam in progress or clearing saved progress.
- After an answer, show right or wrong with words or a mark as well as color.
- Browser storage can be blocked or damaged. The page must still work for that visit.

## Try it

Play a round and a mock exam to the end: with no saved progress, with some, and with a short question bank. Also try a "choose N" question.
