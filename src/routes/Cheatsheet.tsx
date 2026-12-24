import React from 'react';
import CheatsheetView from '../components/CheatsheetView';
import PageShell from '../components/PageShell';
import { labelsFor, plural } from '../lib/shared';
import type { CheatsheetItem, TrackData } from '../lib/types';

export default function CheatsheetPage({ data, items }: { data: TrackData; items: CheatsheetItem[] }) {
  const labels = labelsFor(data.track);
  return (
    <PageShell data={data} title={`Cheat sheet: ${data.track.name}`} heading="Cheat sheet" lead={`${plural(items.length, 'entry', 'entries')} grouped by ${labels.domain.toLowerCase()}. Print this page for a last review.`}>
      <CheatsheetView items={items} />
    </PageShell>
  );
}
