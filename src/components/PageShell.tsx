import React, { type ReactNode } from 'react';
import Layout from '@theme/Layout';
import { TrackProvider } from '../lib/track';
import type { TrackData } from '../lib/types';
import CertFrame from './CertFrame';

/** Layout for every page of a certification. With a heading, it also draws the page title. */
export default function PageShell({ data, title, heading, lead, children }: {
  data: TrackData; title: string; heading?: string; lead: string; children: ReactNode;
}) {
  return (
    <Layout title={title} description={lead}>
      <CertFrame id={data.id}>
        <TrackProvider data={data}>
          <main className="wrap">
            {heading && <div className="page-head center"><h1>{heading}</h1><p>{lead}</p></div>}
            {children}
          </main>
        </TrackProvider>
      </CertFrame>
    </Layout>
  );
}
