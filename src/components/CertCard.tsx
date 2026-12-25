import React from 'react';
import Link from '@docusaurus/Link';
import { summarize, useProgress, type Summary } from '../lib/progress';
import { plural } from '../lib/shared';
import type { CatalogEntry } from '../lib/types';
import Bar from './Bar';
import { shape } from './StarMap';

/** The same certification keeps the same constellation on every visit. */
const seedOf = (id: string) => [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);
const solid = (d: Summary['domains'][number]) => d.level === 'Solid' || d.level === 'Strong';

/** One star per domain, larger when it counts more. It fills with mastery, and two solid neighbors are joined. */
export function Constellation({ id, domains }: { id: string; domains: Summary['domains'] }) {
  const points = shape(domains.length, seedOf(id));
  return (
    <svg viewBox="0 0 200 116" aria-hidden="true">
      {points.slice(1).map((p, i) => <path key={i} className={solid(domains[i]) && solid(domains[i + 1]) ? 'link lit' : 'link'} pathLength={solid(domains[i]) && solid(domains[i + 1]) ? 1 : undefined} d={`M${points[i]}L${p}`} />)}
      {points.map(([x, y], i) => {
        const { id: key, weight, mastery } = domains[i];
        const r = 2.5 + Math.min(weight, 40) / 5;
        return (
          <g key={key}>
            <circle className="cert-card__halo" cx={x} cy={y} r={r + 5} />
            <circle className="cert-card__ring" cx={x} cy={y} r={r} />
            {mastery > 0 && <circle className="star" cx={x} cy={y} r={r * Math.sqrt(mastery / 100)} />}
          </g>
        );
      })}
    </svg>
  );
}

/** One certification as a card: exam facts at first, your progress once there is some. */
export default function CertCard({ cert }: { cert: CatalogEntry }) {
  const { domains, readiness, answered } = summarize(cert, useProgress(cert.id));
  return (
    <Link className="cert-card" to={`/${cert.id}`} style={{ '--accent': cert.accent } as React.CSSProperties}>
      <div className="cert-card__sky"><Constellation id={cert.id} domains={domains} /></div>
      <div className="cert-card__text">
        <span className="muted">{cert.providerName}</span>
        <strong>{cert.name}</strong>
        <div className="cert-card__status muted">
          {answered
            ? <><Bar value={readiness} pass={cert.passPercent} />{readiness}% ready, pass line {cert.passPercent}%</>
            : <>{plural(cert.counts.questions, 'question')}{!cert.fullMock && ', still growing'}, {cert.minutes} min exam</>}
        </div>
      </div>
    </Link>
  );
}
