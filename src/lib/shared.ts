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

/** How a simulated run is built: weighted by domain, capped by what the bank holds. */
export function planMock(track: Track, questions: Question[]) {
  const target = quotas(track.domains, track.assessment.questions);
  const rows = track.domains.map(d => ({
    domain: d,
    target: target.get(d.id)!,
    available: Math.min(target.get(d.id)!, questions.filter(q => q.domain === d.id).length),
  }));
  const size = rows.reduce((n, r) => n + r.available, 0);
  // A short bank gets proportionally less time, so the pace stays realistic.
  const minutes = Math.max(1, Math.round(track.assessment.minutes * (size / track.assessment.questions)));
  return { rows, size, minutes };
}

const rgb = (hex: string) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const luminance = (hex: string) => {
  const [r, g, b] = rgb(hex).map(c => c / 255).map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
/** Moves a color toward white or black until it reads on `on`. */
const readable = (hex: string, on: string, to: number) => {
  let c = hex;
  for (let t = 0.05; contrast(c, on) < 4.6 && t <= 1; t += 0.05) {
    c = `#${rgb(hex).map(v => Math.round(v + (to - v) * t).toString(16).padStart(2, '0')).join('')}`;
  }
  return c;
};

/** Everything a certification tints derives from the two hex values in its track.ts. */
export function accentCss({ base, dark }: Track['accent']): string {
  return `html:root{--prep-accent:${base};--prep-accent-dark:${readable(dark, '#ffffff', 0)};--prep-accent-rgb:${rgb(base)};--prep-accent-text:${readable(dark, '#eef0f5', 0)};--prep-fill:${readable(base, '#ffffff', 0)}}`
    + `html[data-theme='dark']:root{--prep-accent-text:${readable(base, '#2a3040', 255)}}`;
}
