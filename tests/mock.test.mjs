import assert from 'node:assert/strict';
import test from 'node:test';
import { use } from '../scripts/lib.mjs';

const { drawMock, planMock } = await use('src/lib/shared.ts');
const track = {
  domains: [{ id: 1, name: 'A', weight: 60 }, { id: 2, name: 'B', weight: 40 }],
  levels: [{ id: 'basic', label: 'Basic' }, { id: 'exam', label: 'Exam ready' }],
  assessment: { questions: 10, minutes: 20 },
};
const make = (domain, level, from, n) => Array.from({ length: n }, (_, i) => ({ id: from + i, domain, level }));
const none = () => false;
const count = (list, f) => list.filter(f).length;

test('a mock is weighted by domain and uses only the hardest level when it can', () => {
  const bank = [...make(1, 'basic', 1, 30), ...make(1, 'exam', 100, 9), ...make(2, 'basic', 200, 30), ...make(2, 'exam', 300, 9)];
  const run = drawMock(track, bank, none);
  assert.equal(count(run, q => q.domain === 1), 6);
  assert.equal(count(run, q => q.domain === 2), 4);
  assert.ok(run.every(q => q.level === 'exam'));
  assert.equal(new Set(run.map(q => q.id)).size, 10);
  assert.equal(planMock(track, bank).hardest, 10);
});

test('easier questions fill only the gap, and the plan admits it', () => {
  const bank = [...make(1, 'basic', 1, 30), ...make(1, 'exam', 100, 2), ...make(2, 'exam', 300, 9)];
  const run = drawMock(track, bank, none);
  assert.equal(run.length, 10);
  assert.equal(count(run, q => q.domain === 1 && q.level === 'exam'), 2);
  assert.equal(planMock(track, bank).hardest, 6);
});

test('unanswered questions come first, but never ahead of the level', () => {
  const bank = [...make(1, 'exam', 1, 12), ...make(2, 'exam', 100, 4), ...make(2, 'basic', 200, 20)];
  const run = drawMock(track, bank, id => id <= 6 || (id >= 100 && id < 200));
  assert.ok(run.filter(q => q.domain === 1).every(q => q.id > 6));
  assert.ok(run.filter(q => q.domain === 2).every(q => q.level === 'exam'));
});

test('a short bank gives a shorter run, and an empty one gives none', () => {
  assert.equal(drawMock(track, make(1, 'basic', 1, 3), none).length, 3);
  assert.deepEqual(drawMock(track, [], none), []);
});
