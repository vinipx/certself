import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CertRow from '../components/CertRow';
import { useCatalog } from '../lib/catalog';
import type { Provider } from '../lib/types';

export default function ProviderPage({ provider }: { provider: Provider & { id: string } }) {
  const { tracks } = useCatalog();
  return (
    <Layout title={`${provider.name} certifications`} description={provider.summary}>
      <main className="wrap">
        <div className="page-head">
          <div className="crumbs"><Link to="/certifications">Certifications</Link></div>
          <h1>{provider.name}</h1>
          <p>{provider.summary}</p>
        </div>
        <div className="cert-list">{tracks.filter(t => t.provider === provider.id).map(c => <CertRow key={c.id} cert={c} />)}</div>
      </main>
    </Layout>
  );
}
