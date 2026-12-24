import assert from 'node:assert/strict';
import test from 'node:test';
import { use } from '../scripts/lib.mjs';

const { summarize, milestones, starsOf, NONE } = await use('src/lib/progress.ts');
const track = {
  domains: [{ id: 1, name: 'A', weight: 60, available: 20, need: 6 }, { id: 2, name: 'B', weight: 40, available: 2, need: 4 }],
  examQuestions: 10, passPercent: 70, counts: { questions: 22 }, labels: { mock: 'Mock exam', domain: 'Domain' },
};
const answers = (domain, from, results) => Object.fromEntries(results.map((r, i) => [from + i, [domain, r]]));

test('nothing answered', () => {
  const s = summarize(track, NONE);
  assert.equal(s.readiness, 0);
  assert.equal(s.focus.id, 1);
  assert.ok(s.domains.every(d => d.level === 'Not started'));
  assert.ok(milestones(track, NONE).every(m => !m.done));
});

test('one lucky answer is not mastery', () => {
  const s = summarize(track, { ...NONE, answers: answers(1, 1, [1]) });
  assert.equal(s.domains[0].mastery, 17);
  assert.equal(s.readiness, 10);
});

test('enough answers: mastery is the share that is right, weighted like the exam', () => {
  const s = summarize(track, { ...NONE, answers: answers(1, 1, [1, 1, 1, 1, 1, 0, 1, 0]) });
  assert.equal(s.domains[0].mastery, 75);
  assert.equal(s.domains[0].level, 'Strong');
  assert.equal(s.readiness, 45);
  assert.equal(s.focus.id, 2);
});

test('a short bank caps readiness', () => {
  assert.equal(summarize(track, NONE).ceiling, 80);
  assert.equal(summarize(track, { ...NONE, answers: { ...answers(1, 1, Array(20).fill(1)), ...answers(2, 50, [1, 1]) } }).readiness, 80);
});

test('only a full-length mock reaches the last milestone', () => {
  const last = mocks => milestones(track, { ...NONE, mocks }).at(-1).done;
  assert.equal(last([{ at: 1, percent: 90, questions: 8 }]), false);
  assert.equal(last([{ at: 1, percent: 70, questions: 10 }]), true);
});

test('stars follow weight and mastery', () => {
  assert.deepEqual(starsOf({ weight: 27, mastery: 0 }), { stars: 5, lit: 0 });
  assert.deepEqual(starsOf({ weight: 27, mastery: 4 }), { stars: 5, lit: 1 });
  assert.deepEqual(starsOf({ weight: 27, mastery: 100 }), { stars: 5, lit: 5 });
  assert.equal(starsOf({ weight: 5, mastery: 50 }).stars, 3);
  assert.equal(starsOf({ weight: 60, mastery: 50 }).stars, 7);
});
