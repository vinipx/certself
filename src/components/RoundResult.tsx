import React, { type ReactNode } from 'react';
import { milestones, starsOf, summarize, type TrackProgress } from '../lib/progress';
import { isRight, plural } from '../lib/shared';
import type { CatalogEntry, Question } from '../lib/types';
import Bar from './Bar';
import Readiness from './Readiness';
import ReviewCard from './ReviewCard';
import ProgressView from './ProgressView';
import Sky from './Sky';
import { domainSky } from './StarMap';

export interface Answered { q: Question; selected: number[] }

export function Steps({ results }: { results: (boolean | null)[] }) {
  return (
    <div className="steps-bar" role="img" aria-label={`${results.filter(r => r).length} right of ${results.length}`}>
      {results.map((r, i) => <i key={i} className={r === null ? undefined : r ? 'right' : 'missed'} />)}
    </div>
  );
}

/** What a finished round changed. It celebrates gains and stays matter-of-fact about the rest. */
export default function RoundResult({ cert, before, after, rows, actions }: {
  cert: CatalogEntry; before: TrackProgress; after: TrackProgress; rows: Answered[]; actions: ReactNode;
}) {
  const [was, now] = [summarize(cert, before), summarize(cert, after)];
  const right = rows.filter(r => isRight(r.q, r.selected)).length;
  const missed = rows.filter(r => !isRight(r.q, r.selected));
  const gain = now.readiness - was.readiness;
  const newStars = now.domains.reduce((n, d, i) => n + Math.max(0, starsOf(d).lit - starsOf(was.domains[i]).lit), 0);
  const order = ['Not started', 'Learning', 'Solid', 'Strong'];
  const up = now.domains.filter((d, i) => order.indexOf(d.level) > order.indexOf(was.domains[i].level) && d.mastery >= 50);
  const touched = now.domains.filter(d => rows.some(r => r.q.domain === d.id));
  const steps = milestones(cert, after);
  const reached = steps.filter((m, i) => m.done && !milestones(cert, before)[i].done);
  const next = steps.find(m => !m.done);
  return (
    <>
      <section className="band bleed"><Sky />
        <div className="wrap band__grid">
          <div>
            <h1>{newStars > 0 ? `${plural(newStars, 'new star')}.` : gain > 0 ? `${plural(gain, 'point')} closer.` : missed.length ? 'Good to know.' : 'All right.'}</h1>
            {rows.length <= 25 && <Steps results={rows.map(r => isRight(r.q, r.selected))} />}
            <p>
              {right} of {rows.length} right.{' '}
              {up.length > 0 ? up.map(d => `${d.name} is now ${d.level}.`).join(' ')
                : missed.length ? 'The ones you missed come up first next time.' : 'Every answer was right.'}
            </p>
            <Readiness value={now.readiness} from={was.readiness} pass={cert.passPercent} />
            <div className="actions">{actions}</div>
          </div>
          <ProgressView sky={domainSky(touched, was.domains)} gauge={{ value: now.readiness, from: was.readiness, pass: cert.passPercent }} />
        </div>
      </section>
      <div className="panels">
        <div className="panel">
          <h3>{cert.labels.domains} in this round</h3>
          {touched.map(d => (
            <div key={d.id} className="mini-domain">
              <div className="split"><span>{d.name}</span><span>{d.mastery}%</span></div>
              <Bar value={d.mastery} pass={cert.passPercent} />
            </div>
          ))}
        </div>
        <div className="panel">
          <h3>{reached.length ? 'Milestone reached' : next ? 'Next milestone' : 'Every milestone reached'}</h3>
          <p>{reached.length ? reached.map(m => m.title).join('. ') : next?.title ?? 'You have done everything there is to do here.'}</p>
        </div>
      </div>
      {missed.length > 0 && (
        <section className="narrow review">
          <h2>Worth another look</h2>
          {missed.map((r, i) => <ReviewCard key={r.q.id} q={r.q} selected={r.selected} num={i + 1} />)}
        </section>
      )}
    </>
  );
}
