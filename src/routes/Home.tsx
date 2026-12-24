import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CertCard from '../components/CertCard';
import SampleQuestion from '../components/SampleQuestion';
import { useCatalog } from '../lib/catalog';
import { site } from '../lib/site';
import type { Sample } from '../lib/types';

export default function Home({ samples }: { samples: Sample[] }) {
  const { tracks, topics } = useCatalog();
  const used = topics.map(t => ({ ...t, n: tracks.filter(c => c.topics.includes(t.id)).length })).filter(t => t.n);
  return (
    <Layout title={site.tagline} description="Free study guides, flashcards, quizzes and mock exams for technical certifications.">
      <main className="wrap">
        <div className="home-hero">
          <div>
            <h1>Get certified, at your own pace.</h1>
            <p className="lead">Free study guides, flashcards and practice questions, with every answer explained. No account and no streaks to keep.</p>
            <div className="actions">
              <Link className="button button--primary button--lg" to="/certifications">Browse certifications</Link>
            </div>
          </div>
          {samples.length > 0 && <SampleQuestion samples={samples} />}
        </div>

        <section className="section">
          <div className="section-head"><h2>Certifications</h2>{tracks.length > 6 && <Link to="/certifications">See all {tracks.length}</Link>}</div>
          <div className="cert-grid">{tracks.slice(0, 6).map(c => <CertCard key={c.id} cert={c} />)}</div>
        </section>

        <section className="section">
          <h2>Browse by topic</h2>
          <div className="topic-list">
            {used.map(t => <Link key={t.id} to={`/certifications?topic=${t.id}`}><span>{t.name}</span><span className="muted">{t.n}</span></Link>)}
          </div>
        </section>

        <section className="section">
          <h2>How it works</h2>
          <div className="steps">
            <div><h3>Read</h3><p>A short guide to each exam domain, ordered by how much it counts.</p></div>
            <div><h3>Practice</h3><p>Flashcards for recall, then questions that explain why each answer is right or wrong.</p></div>
            <div><h3>Rehearse</h3><p>A mock exam with the real length and weighting, whenever you feel ready for it.</p></div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
