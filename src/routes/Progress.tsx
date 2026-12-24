import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CertRow from '../components/CertRow';
import Milestones from '../components/Milestones';
import { useCatalog } from '../lib/catalog';
import { clearProgress, useAllProgress } from '../lib/progress';

export default function Progress() {
  const all = useAllProgress();
  const [asking, setAsking] = useState(false);
  const started = useCatalog().tracks.filter(t => all[t.id]).sort((a, b) => all[b.id].at - all[a.id].at);
  return (
    <Layout title="Your progress" description="Your readiness and milestones for each certification you practice on CertSelf.">
      <main className="wrap">
        <div className="page-head">
          <h1>Your progress</h1>
          <p>Kept in this browser only. There is no account, and nothing is sent to us.</p>
        </div>
        {started.length === 0 && (
          <div className="panel">
            <h2>Nothing here yet</h2>
            <p>Answer your first questions and your readiness appears here.</p>
            <Link className="button button--primary" to="/certifications">Choose a certification</Link>
          </div>
        )}
        {started.map(c => (
          <section key={c.id} className="progress-item"><CertRow cert={c} /><Milestones cert={c} progress={all[c.id]} /></section>
        ))}
        {started.length > 0 && (
          <div className="actions section">
            {asking ? (
              <>
                <span>Erase all progress in this browser? This can’t be undone.</span>
                <button className="button button--primary" onClick={() => { clearProgress(); setAsking(false); }}>Erase it</button>
                <button className="button button--secondary" onClick={() => setAsking(false)}>Keep it</button>
              </>
            ) : <button className="button button--secondary" onClick={() => setAsking(true)}>Start over</button>}
          </div>
        )}
      </main>
    </Layout>
  );
}
