import React from 'react';
import Link from '@docusaurus/Link';
import { summarize, useProgress } from '../lib/progress';
import { plural } from '../lib/shared';
import type { CatalogEntry } from '../lib/types';
import Bar from './Bar';

/** One certification in a list, with your progress once there is some. */
export default function CertRow({ cert }: { cert: CatalogEntry }) {
  const { readiness, answered } = summarize(cert, useProgress(cert.id));
  return (
    <Link className="cert-row" to={`/${cert.id}`}>
      <div>
        <div className="cert-row__name"><span className="cert-dot" style={{ background: cert.accent }} />{cert.name}</div>
        <div className="muted">{cert.providerName}{cert.version && `, ${cert.version}`} · {plural(cert.counts.questions, 'question')}{!cert.fullMock && ', still growing'}</div>
      </div>
      <div className="cert-row__progress">
        <Bar value={readiness} />
        <span className="muted">{answered ? `${readiness}% ready` : 'Not started'}</span>
      </div>
      <span className="cert-row__go">{answered ? 'Continue' : 'Open'}</span>
    </Link>
  );
}
