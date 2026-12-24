/**
 * Progress lives in the visitor's own browser: no account, nothing sent anywhere.
 * The top half works out scores and has no browser code, so tests can run it.
 */
import { useSyncExternalStore } from 'react';
import type { CatalogEntry } from './types';

export interface MockScore { at: number; percent: number; questions: number }
export interface TrackProgress {
  /** Latest answer per question id: [domain, 1 if right]. */
  answers: Record<string, [number, 0 | 1]>;
  mocks: MockScore[];
  /** When this track was last practiced. */
  at: number;
}
type Scored = Pick<CatalogEntry, 'domains' | 'examQuestions' | 'passPercent' | 'counts' | 'labels'>;

export type LevelName = 'Not started' | 'Learning' | 'Solid' | 'Strong';
const SOLID = 50;
const STRONG = 75;
export const levelName = (mastery: number, answered: number): LevelName =>
  !answered ? 'Not started' : mastery >= STRONG ? 'Strong' : mastery >= SOLID ? 'Solid' : 'Learning';

export const NONE: TrackProgress = { answers: {}, mocks: [], at: 0 };

/**
 * Mastery of a domain = share of right answers, scaled down until you have answered
 * as many questions as the real exam asks about it. Readiness = mastery weighted like the exam.
 */
export function summarize(t: Scored, p: TrackProgress) {
  const rows = Object.values(p.answers);
  const domains = t.domains.map(d => {
    const mine = rows.filter(([id]) => id === d.id);
    const right = mine.reduce((n, [, ok]) => n + ok, 0);
    const exact = mine.length ? (right / mine.length) * Math.min(1, mine.length / d.need) * 100 : 0;
    const mastery = Math.round(exact);
    return { ...d, exact, mastery, answered: mine.length, level: levelName(mastery, mine.length) };
  });
  return {
    domains,
    answered: rows.length,
    readiness: Math.round(domains.reduce((n, d) => n + d.exact * d.weight, 0) / 100),
    /** The most a short question bank can show. */
    ceiling: Math.round(t.domains.reduce((n, d) => n + d.weight * Math.min(1, d.available / d.need), 0)),
    bestMock: p.mocks.length ? Math.max(...p.mocks.map(m => m.percent)) : null,
    /** Where the next round would add the most, among domains that have questions. */
    focus: domains.filter(d => d.available > 0 && d.exact < 100)
      .sort((a, b) => b.weight * (100 - b.exact) - a.weight * (100 - a.exact))[0],
  };
}
export type Summary = ReturnType<typeof summarize>;

/** A domain drawn as stars: one for each five percent of the exam, lit in step with mastery. */
export function starsOf({ weight, mastery }: { weight: number; mastery: number }) {
  const stars = Math.min(7, Math.max(3, Math.round(weight / 5)));
  return { stars, lit: mastery > 0 ? Math.max(1, Math.round((mastery / 100) * stars)) : 0 };
}

export function milestones(t: Scored, p: TrackProgress) {
  const s = summarize(t, p);
  const { mock, domain } = t.labels;
  return [
    { title: 'First ten questions answered', done: s.answered >= 10 },
    { title: `First ${mock.toLowerCase()} finished`, done: p.mocks.length > 0 },
    { title: 'Half of the question bank answered', done: s.answered > 0 && s.answered >= t.counts.questions / 2 },
    { title: `Every ${domain.toLowerCase()} at Solid or better`, done: s.domains.every(d => d.mastery >= SOLID) },
    // A run shorter than the real exam says little about passing it.
    { title: `Past the pass line on a full ${mock.toLowerCase()}`, done: p.mocks.some(m => m.questions >= t.examQuestions && m.percent >= t.passPercent) },
  ];
}

/* ---- Browser storage --------------------------------------- */

const KEY = 'certself-progress-1';
type Store = Record<string, TrackProgress>;
const EMPTY: Store = {};
let cache: Store | null = null;
const listeners = new Set<() => void>();

function read(): Store {
  if (cache) return cache;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    cache = saved && typeof saved === 'object' ? saved as Store : {};
  } catch {
    cache = {}; // Storage is blocked or damaged: progress lasts for this visit only.
  }
  return cache;
}
function write(next: Store) {
  cache = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* same as above */ }
  listeners.forEach(l => l());
}
function subscribe(listener: () => void) {
  const fromOtherTab = (e: StorageEvent) => { if (e.key === KEY || e.key === null) { cache = null; listener(); } };
  listeners.add(listener);
  window.addEventListener('storage', fromOtherTab);
  return () => { listeners.delete(listener); window.removeEventListener('storage', fromOtherTab); };
}

const withDefaults = (p?: Partial<TrackProgress>): TrackProgress => (p ? { ...NONE, ...p } : NONE);

/** Empty while the server renders and during hydration, then the saved progress. */
export const useAllProgress = () => useSyncExternalStore(subscribe, read, () => EMPTY);
export const useProgress = (id: string) => withDefaults(useAllProgress()[id]);
export const progressNow = (id: string) => withDefaults(read()[id]);

export function saveAnswers(id: string, results: { question: number; domain: number; right: boolean }[], mock?: Omit<MockScore, 'at'>) {
  if (!results.length && !mock) return;
  const old = progressNow(id);
  const answers = { ...old.answers };
  for (const r of results) answers[r.question] = [r.domain, r.right ? 1 : 0];
  const at = Date.now();
  write({ ...read(), [id]: { answers, mocks: mock ? [...old.mocks, { ...mock, at }].slice(-20) : old.mocks, at } });
}
export const clearProgress = () => write({});
