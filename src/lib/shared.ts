/** Pure helpers used by the browser UI, the build plugin and the validator. */
import type { Domain, Labels, Question, Track } from './types';

export function labelsFor(track: Pick<Track, 'kind' | 'labels'>): Labels {
  const cert = track.kind === 'certification';
  return {
    domain: cert ? 'Domain' : 'Module',
    domains: cert ? 'Domains' : 'Modules',
    mock: cert ? 'Mock exam' : 'Assessment',
    antiPatterns: cert ? 'Anti-patterns' : 'Common mistakes',
    overview: cert ? 'Exam overview' : 'Program overview',
    ...track.labels,
  };
}

/** Largest-remainder split, so the counts always add up to exactly `total`. */
export function quotas(domains: Domain[], total: number): Map<number, number> {
  const rows = domains.map(d => {
    const exact = (d.weight / 100) * total;
    return { id: d.id, n: Math.floor(exact), rest: exact - Math.floor(exact) };
  });
  let left = total - rows.reduce((s, r) => s + r.n, 0);
  for (const r of [...rows].sort((a, b) => b.rest - a.rest)) {
    if (left-- <= 0) break;
    r.n += 1;
  }
  return new Map(rows.map(r => [r.id, r.n]));
}

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const letter = (i: number) => String.fromCharCode(65 + i);

export const correctSet = (q: Question): number[] => (Array.isArray(q.correct) ? q.correct : [q.correct]);
export const isMulti = (q: Question) => Array.isArray(q.correct);
/** All-or-nothing: every right option and no wrong one. */
export const isRight = (q: Question, selected: number[]) => {
  const c = correctSet(q);
  return selected.length === c.length && c.every(i => selected.includes(i));
};
/** Next selection after clicking option i. Choose-N questions stop at N picks. */
export function pick(q: Question, selected: number[], i: number): number[] {
  if (!isMulti(q)) return [i];
  if (selected.includes(i)) return selected.filter(x => x !== i);
  return selected.length < correctSet(q).length ? [...selected, i] : selected;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** How a simulated run is built: weighted by domain, hardest level first, capped by what the bank holds. */
export function planMock(track: Track, questions: Question[]) {
  const target = quotas(track.domains, track.assessment.questions);
  const level = track.levels[track.levels.length - 1];
  const rows = track.domains.map(d => {
    const mine = questions.filter(q => q.domain === d.id);
    const need = target.get(d.id)!;
    return { domain: d, target: need, available: Math.min(need, mine.length), hardest: Math.min(need, mine.filter(q => q.level === level.id).length) };
  });
  const size = rows.reduce((n, r) => n + r.available, 0);
  // A short bank gets proportionally less time, so the pace stays realistic.
  const minutes = Math.max(1, Math.round(track.assessment.minutes * (size / track.assessment.questions)));
  return { rows, size, minutes, level, hardest: rows.reduce((n, r) => n + r.hardest, 0) };
}

/**
 * Picks the questions for a simulated run. An easier question only fills a gap that the hardest level leaves,
 * so the score isn't flattered. Within a level, unanswered questions come first, so it doesn't reward memory.
 */
export function drawMock(track: Track, questions: Question[], answered: (id: number) => boolean): Question[] {
  const rank = new Map(track.levels.map((l, i) => [l.id, i]));
  return shuffle(planMock(track, questions).rows.flatMap(r => shuffle(questions.filter(q => q.domain === r.domain.id))
    .sort((a, b) => rank.get(b.level)! - rank.get(a.level)! || Number(answered(a.id)) - Number(answered(b.id)))
    .slice(0, r.available)));
}
