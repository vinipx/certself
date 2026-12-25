import React from 'react';
import Link from '@docusaurus/Link';
import { starsOf, type Summary } from '../lib/progress';

export interface Constellation {
  key: string | number;
  name: string;
  note: string;
  stars: number;
  lit: number;
  /** Stars that were lit before the last round. Newer ones get a ring. */
  was?: number;
  to?: string;
}

/** Repeatable randomness: the same constellation keeps its shape on every visit, on the server and in the browser. */
function seeded(seed: number) {
  let s = (seed * 7919 + 101) % 2147483647;
  const next = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  next(); next();
  return next;
}

/** Stars along an open, uneven arc, so that every shape reads as a path you complete. */
export function shape(stars: number, seed: number): [number, number][] {
  const rnd = seeded(seed);
  const start = rnd() * 360;
  const sweep = 45 * Math.min(stars, 7) - 20;
  const raw = Array.from({ length: stars }, (_, i) => {
    const a = ((start + (sweep * i) / Math.max(stars - 1, 1) + (rnd() - 0.5) * 22) * Math.PI) / 180;
    const r = 0.72 + rnd() * 0.28;
    return [r * Math.cos(a) * 1.5, r * Math.sin(a)];
  });
  // Center it and let it fill the frame without stretching.
  const [xs, ys] = [raw.map(p => p[0]), raw.map(p => p[1])];
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const scale = Math.min(156 / (right - left || 1), 84 / (bottom - top || 1));
  return raw.map(([x, y]) => [Math.round(100 + (x - (left + right) / 2) * scale), Math.round(58 + (y - (top + bottom) / 2) * scale)]);
}

function Figure({ stars, lit, was = lit, seed }: { stars: number; lit: number; was?: number; seed: number }) {
  const points = shape(stars, seed);
  // Stars light one after another along the path, constellation after constellation.
  const step = (i: number) => ({ animationDelay: `${(seed * 0.14 + i * 0.16).toFixed(2)}s` });
  return (
    <svg viewBox="0 0 200 116" aria-hidden="true">
      {points.slice(1).map((p, i) => <path key={i} className={i + 1 < lit ? 'link lit' : 'link'} pathLength={i + 1 < lit ? 1 : undefined} style={step(i + 0.5)} d={`M${points[i]}L${p}`} />)}
      {points.map(([x, y], i) => (i < lit ? (
        <g key={i} className="star-lit" style={step(i)}>
          {i >= was && <circle className="star-new" cx={x} cy={y} r="17" />}
          <circle className="star-glow" cx={x} cy={y} r="11" />
          <circle className="star" cx={x} cy={y} r="5" />
        </g>
      ) : <circle key={i} className="star-dark" cx={x} cy={y} r="4" />))}
    </svg>
  );
}

export default function StarMap({ items }: { items: Constellation[] }) {
  return (
    <ul className={`starmap starmap--${items.length}`}>
      {items.map((c, i) => {
        const inside = (
          <>
            <Figure stars={c.stars} lit={c.lit} was={c.was} seed={i + 1} />
            <strong>{c.name}</strong>
            <span>{c.note}</span>
          </>
        );
        return <li key={c.key}>{c.to ? <Link to={c.to}>{inside}</Link> : inside}</li>;
      })}
    </ul>
  );
}

/** One constellation per domain: heavier domains have more stars, and mastery lights them. */
export function domainSky(now: Summary['domains'], was?: Summary['domains'], to?: (id: number) => string): Constellation[] {
  return now.map(d => {
    const old = was?.find(o => o.id === d.id);
    return {
      key: d.id, name: d.name, ...starsOf(d), was: old && starsOf(old).lit, to: to?.(d.id),
      note: !d.answered ? d.level : old && old.mastery !== d.mastery ? `${old.mastery}% to ${d.mastery}%, ${d.level}` : `${d.mastery}%, ${d.level}`,
    };
  });
}
