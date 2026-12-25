import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CertCard from '../components/CertCard';
import Milestones from '../components/Milestones';
import ProgressView from '../components/ProgressView';
import SampleQuestion from '../components/SampleQuestion';
import Sky from '../components/Sky';
import { domainSky } from '../components/StarMap';
import { useCatalog } from '../lib/catalog';
import { levelName, summarize, useAllProgress, NONE } from '../lib/progress';
import { site } from '../lib/site';
import type { CatalogEntry, Sample } from '../lib/types';

/** What a first-time visitor sees: a real exam with made-up progress, labelled as an example. */
function example(cert: CatalogEntry) {
  const domains = summarize(cert, NONE).domains.map((d, i) => {
    const mastery = [82, 64, 100, 41, 58][i % 5];
    return { ...d, mastery, answered: 1, level: levelName(mastery, 1) };
  });
  return { domains, readiness: Math.round(domains.reduce((n, d) => n + d.mastery * d.weight, 0) / 100) };
}

/** How many certifications the home page lists before it points to the full catalog. */
const LIMIT = 9;

export default function Home({ samples }: { samples: Sample[] }) {
  const { tracks, topics } = useCatalog();
  const all = useAllProgress();
  const [topic, setTopic] = useState('');
  // Whatever you practiced last is what you most likely came back for.
  const started = tracks.filter(t => all[t.id]).sort((a, b) => all[b.id].at - all[a.id].at);
  const current = started[0];
  const shown = current ?? tracks[0];
  const summary = current ? summarize(current, all[current.id]) : shown && example(shown);
  // One certification per provider comes first, so the limit never hides a whole provider.
  const leads = tracks.filter((t, i) => tracks.findIndex(o => o.provider === t.provider) === i);
  const matching = [...new Set([...started, ...leads, ...tracks])].filter(t => !topic || t.topics.includes(topic));
  const used = topics.filter(t => tracks.some(c => c.topics.includes(t.id)));
  return (
    <Layout title={site.tagline} description="Free study guides, flashcards, quizzes and mock exams for technical certifications, with a readiness score that shows when you are ready.">
      <main>
        <section className="band"><Sky />
          <div className="wrap band__grid">
            <div>
              <h1>Light up what you know.</h1>
              <p>Practice in short rounds. As you master each part of an exam its stars light up, and you can see how far you are from the pass line.</p>
              <div className="actions">
                {current
                  ? <Link className="button button--primary button--lg" to={`/${current.id}`}>Continue {current.shortName}</Link>
                  : <Link className="button button--primary button--lg" to="/certifications">Choose a certification</Link>}
              </div>
            </div>
            {summary && (
              <ProgressView
                key={current?.id} sky={domainSky(summary.domains)} gauge={{ value: summary.readiness, pass: shown.passPercent }}
                note={current ? `${current.name}, ${summary.readiness}% ready` : `Example progress in ${shown.name}`}
              />
            )}
          </div>
        </section>

        <div className="wrap">
          <section className="section">
            <div className="section-head">
              <h2>{current ? 'Your certifications' : 'Certifications'}</h2>
              {matching.length > LIMIT && <Link to={`/certifications${topic && `?topic=${topic}`}`}>See all {matching.length}</Link>}
            </div>
            <div className="filter-tabs" role="group" aria-label="Topics">
              {[{ id: '', name: 'All topics' }, ...used].map(t => (
                <button key={t.id} aria-pressed={topic === t.id} className={`filter-tab${topic === t.id ? ' active' : ''}`} onClick={() => setTopic(t.id)}>{t.name}</button>
              ))}
            </div>
            <ul className="cert-cards" aria-live="polite">{matching.slice(0, LIMIT).map(c => <li key={c.id}><CertCard cert={c} /></li>)}</ul>
          </section>
        </div>

        <section className="tint">
          <div className="wrap split-2">
            {samples.length > 0 && <SampleQuestion samples={samples} />}
            <div>
              {current ? (
                <><h2>Milestones</h2><p className="muted">{current.name}</p><Milestones cert={current} progress={all[current.id]} /></>
              ) : (
                <div className="how">
                  <h2>How it works</h2>
                  <h3>Short rounds</h3><p>Ten questions, a few minutes. What you missed comes up first next time.</p>
                  <h3>A map of the exam</h3><p>Each constellation is one part of the exam. The more it counts, the more stars it has.</p>
                  <h3>One honest number</h3><p>Readiness is weighted like the real exam. It stays in your browser, with no account.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
