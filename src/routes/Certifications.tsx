import React from 'react';
import { useHistory, useLocation } from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Layout from '@theme/Layout';
import CertCard from '../components/CertCard';
import { useCatalog } from '../lib/catalog';

/** Filters live in the URL, so a filtered list can be linked and the back button works. */
export default function Certifications() {
  const { tracks, topics, providers } = useCatalog();
  const { search } = useLocation();
  const history = useHistory();
  const params = new URLSearchParams(useIsBrowser() ? search : '');
  const [q, topic, provider] = ['q', 'topic', 'provider'].map(k => params.get(k) ?? '');

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(search);
    if (value) next.set(key, value); else next.delete(key);
    history.replace({ search: next.toString() });
  };

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const topicName = new Map(topics.map(t => [t.id, t.name]));
  const shown = tracks.filter(t => {
    if (topic && !t.topics.includes(topic)) return false;
    if (provider && t.provider !== provider) return false;
    const text = [t.name, t.shortName, t.providerName, t.version, t.summary, ...t.technologies, ...t.topics.map(x => topicName.get(x))].join(' ').toLowerCase();
    return words.every(w => text.includes(w));
  });

  const row = (key: string, label: string, value: string, options: { id: string; name: string }[]) => (
    <div className="filter-tabs" role="group" aria-label={label}>
      {[{ id: '', name: `All ${label.toLowerCase()}` }, ...options].map(o => (
        <button key={o.id} aria-pressed={value === o.id} className={`filter-tab${value === o.id ? ' active' : ''}`} onClick={() => set(key, o.id)}>{o.name}</button>
      ))}
    </div>
  );

  return (
    <Layout title="Certifications" description="Every certification you can prepare for on CertSelf, by topic, provider and technology.">
      <main className="wrap">
        <div className="page-head"><h1>Certifications</h1><p>Search by name or technology, or narrow the list by topic and provider.</p></div>
        <div className="catalog-controls">
          <input className="search" type="search" aria-label="Search certifications" placeholder="Search, for example S3 or MCP" value={q} onChange={e => set('q', e.target.value)} />
          {row('topic', 'Topics', topic, topics.filter(t => tracks.some(c => c.topics.includes(t.id))))}
          {row('provider', 'Providers', provider, providers)}
        </div>
        <div className="cert-grid" aria-live="polite">{shown.map(c => <CertCard key={c.id} cert={c} />)}</div>
        {shown.length === 0 && (
          <p className="muted">Nothing matches yet. <button className="filter-tab" onClick={() => history.replace({ search: '' })}>Clear filters</button></p>
        )}
      </main>
    </Layout>
  );
}
