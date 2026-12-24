import React from 'react';
import Link from '@docusaurus/Link';
import DomainCards from '../components/DomainCards';
import ExamStats from '../components/ExamStats';
import PageShell from '../components/PageShell';
import { labelsFor, plural } from '../lib/shared';
import type { TrackData } from '../lib/types';

export default function TrackHome({ data }: { data: TrackData }) {
  const { track, id, providerName, counts } = data;
  const labels = labelsFor(track);
  const domain = labels.domain.toLowerCase();
  const tools = [
    { show: 1, to: 'study-guide/intro', title: 'Study guide', desc: `A closer look at each of the ${track.domains.length} ${labels.domains.toLowerCase()}.` },
    { show: counts.flashcards, to: 'flashcards', title: 'Flashcards', desc: `${plural(counts.flashcards, 'card')} to build recall, one idea at a time.` },
    { show: counts.antiPatterns, to: 'study-guide/anti-patterns', title: labels.antiPatterns, desc: `${plural(counts.antiPatterns, 'tempting wrong answer')} and what to do instead.` },
    { show: counts.questions, to: 'quiz', title: 'Practice quiz', desc: `${plural(counts.questions, 'question')}, each with an explanation and links to the source.` },
    { show: counts.questions, to: 'mock', title: labels.mock, desc: `Weighted by ${domain}, with or without feedback as you go.` },
    { show: counts.cheatsheet, to: 'cheatsheet', title: 'Cheat sheet', desc: `${plural(counts.cheatsheet, 'short entry', 'short entries')} for a last review, ready to print.` },
  ].filter(t => t.show);
  return (
    <PageShell data={data} title={track.name} lead={track.summary}>
      <div className="cert-hero">
        <div className="crumbs"><Link to={`/${id.split('/')[0]}`}>{providerName}</Link>{track.version && ` · ${track.version}`}</div>
        <h1>{track.name}</h1>
        <p className="lead">{track.summary}</p>
        <div className="actions">
          <Link className="button button--primary button--lg" to={`/${id}/study-guide/intro`}>Start studying</Link>
          {counts.questions > 0 && <Link className="button button--secondary button--lg" to={`/${id}/quiz`}>Take a quiz</Link>}
        </div>
        <ExamStats />
      </div>
      <section className="section">
        <h2>Ways to study</h2>
        <div className="features-grid">
          {tools.map(t => (
            <Link key={t.to} className="feature-card" to={`/${id}/${t.to}`}>
              <div className="feature-title">{t.title}</div><div className="feature-desc">{t.desc}</div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section"><h2>{labels.domains}</h2><DomainCards /></section>
      <p className="disclaimer">{track.disclaimer}</p>
    </PageShell>
  );
}
