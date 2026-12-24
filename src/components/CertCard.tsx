import React from 'react';
import Link from '@docusaurus/Link';
import { plural } from '../lib/shared';
import type { CatalogEntry } from '../lib/types';

export default function CertCard({ cert }: { cert: CatalogEntry }) {
  return (
    <Link className="cert-card" to={`/${cert.id}`}>
      <div className="cert-card__top">
        <span className="cert-card__provider"><span className="cert-dot" style={{ background: cert.accent.base }} />{cert.providerName}</span>
        {!cert.fullMock && <span className="pill">In progress</span>}
      </div>
      <div className="cert-card__name">{cert.name}</div>
      <div className="cert-card__summary">{cert.summary}</div>
      <div className="cert-card__foot">
        {plural(cert.counts.questions, 'question')} · {plural(cert.counts.flashcards, 'flashcard')}{cert.version && ` · ${cert.version}`}
      </div>
    </Link>
  );
}
