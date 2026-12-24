import React from 'react';
import Link from '@docusaurus/Link';
import { useTrack } from '../lib/track';

export default function DomainCards() {
  const { track, labels, domainClass, to } = useTrack();
  return (
    <div className="domain-cards">
      {track.domains.map(d => (
        <Link key={d.id} className="domain-card" to={to(`study-guide/${d.docs[0]}`)}>
          <div className="domain-card-head">
            <span className={`domain-badge ${domainClass(d.id)}`}>{labels.domain} {d.id}</span>
            <span className="domain-weight">{d.weight}%</span>
          </div>
          <div className="domain-card-title">{d.name}</div>
          <div className="domain-card-desc">{d.topics.join(', ')}</div>
          <div className="domain-progress">
            <div className={`domain-progress-fill fill-${domainClass(d.id)}`} style={{ width: `${d.weight}%` }} />
          </div>
        </Link>
      ))}
    </div>
  );
}
