import React from 'react';
import { milestones, type TrackProgress } from '../lib/progress';
import type { CatalogEntry } from '../lib/types';

export default function Milestones({ cert, progress }: { cert: CatalogEntry; progress: TrackProgress }) {
  return (
    <ul className="milestones">
      {milestones(cert, progress).map(m => (
        <li key={m.title} className={m.done ? 'done' : undefined}>
          <svg width="28" height="28" viewBox="0 0 30 30" aria-hidden="true">
            <path className="milestones__hex" d="M15 2l11 6.4v13.2L15 28 4 21.6V8.4Z" />
            {m.done && <path className="milestones__tick" d="M10 15.3l3.6 3.6 6.8-7.4" />}
          </svg>
          <span>{m.title}{m.done && <span className="sr-only"> (reached)</span>}</span>
        </li>
      ))}
    </ul>
  );
}
