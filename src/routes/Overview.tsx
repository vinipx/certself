import React from 'react';
import Link from '@docusaurus/Link';
import PageShell from '../components/PageShell';
import { labelsFor } from '../lib/shared';
import { useTrack } from '../lib/track';
import type { TrackData } from '../lib/types';

function Overview() {
  const { track, labels, counts, to, domainClass, levelClass } = useTrack();
  const { scenarios, audience, plan } = track;
  const byWeight = [...track.domains].sort((a, b) => b.weight - a.weight);
  return (
      <div className="overview narrow">
        <h2>Format</h2>
        <div className="fact-grid">
          {track.assessment.facts.map(f => (
            <div key={f.label} className="fact"><div className="fact-label">{f.label}</div><div className="fact-value">{f.value}</div></div>
          ))}
        </div>
        <p className="verified">
          {track.version && <>Version {track.version}. </>}
          {track.verifiedOn && <>Checked against official sources on {track.verifiedOn}.</>}
        </p>

        <h2>{labels.domains} by weight</h2>
        {byWeight.map(d => (
          <div key={d.id} className="weight-row">
            <span className={`domain-badge ${domainClass(d.id)}`}>{labels.domain} {d.id}</span>
            <div style={{ flex: 1 }}>
              <div className="weight-row-head"><Link to={to(`study-guide/${d.docs[0]}`)}>{d.name}</Link><span>{d.weight}%</span></div>
              <div className="domain-progress"><div className={`domain-progress-fill fill-${domainClass(d.id)}`} style={{ width: `${d.weight}%` }} /></div>
            </div>
          </div>
        ))}

        <h2>Question levels</h2>
        <ul>
          {track.levels.map(l => <li key={l.id}><span className={`level-badge ${levelClass(l.id)}`}>{l.label}</span> {l.tests}</li>)}
        </ul>

        {scenarios && (
          <>
            <h2>Scenarios</h2>
            <p>{scenarios.intro}</p>
            {scenarios.items.map(s => (
              <div key={s.title} className="scenario-box">
                <div className="scenario-title">{s.title}</div>
                <div className="scenario-desc">{s.desc}</div>
                <div className="scenario-domains">
                  {s.domains.map(d => <span key={d} className={`domain-badge ${domainClass(d)}`}>{labels.domain} {d}</span>)}
                </div>
              </div>
            ))}
          </>
        )}

        {audience && (
          <>
            <h2>Who it is for</h2>
            <p>{audience.intro}</p>
            <ul>{audience.points.map(p => <li key={p}>{p}</li>)}</ul>
          </>
        )}

        {plan && (
          <>
            <h2>{plan.title}</h2>
            {plan.phases.map(p => (
              <div key={p.when} className="plan-row">
                <span className="plan-when">{p.when}</span>
                <div className="fact" style={{ flex: 1 }}><div className="fact-value">{p.title}</div><div className="plan-tasks">{p.tasks}</div></div>
              </div>
            ))}
          </>
        )}

        <h2>Official resources</h2>
        <div className="fact-grid">
          {track.resources.map(r => (
            <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="fact">
              <div className="fact-value">{r.title}</div><div className="plan-tasks">{r.desc}</div>
            </a>
          ))}
        </div>
        <p className="disclaimer">{track.disclaimer}</p>
        <div className="actions">
          {counts.questions > 0 && <Link className="button button--primary" to={to('quiz')}>Take a quiz</Link>}
          <Link className="button button--secondary" to={to('study-guide/intro')}>Open study guide</Link>
        </div>
      </div>
  );
}

export default function OverviewPage({ data }: { data: TrackData }) {
  const labels = labelsFor(data.track);
  return (
    <PageShell data={data} title={`${labels.overview}: ${data.track.name}`} heading={labels.overview} lead={data.track.summary}>
      <Overview />
    </PageShell>
  );
}
