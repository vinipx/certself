import React from 'react';
import QuizEngine from '../components/QuizEngine';
import PageShell from '../components/PageShell';
import { labelsFor, plural } from '../lib/shared';
import type { Question, TrackData } from '../lib/types';

export default function QuizPage({ data, items }: { data: TrackData; items: Question[] }) {
  const labels = labelsFor(data.track);
  return (
    <PageShell data={data} title={`Practice quiz: ${data.track.name}`} heading="Practice quiz" lead={`${plural(items.length, 'question')} across ${data.track.domains.length} ${labels.domains.toLowerCase()}. Pick what you want to work on; every answer is explained.`}>
      <QuizEngine items={items} />
    </PageShell>
  );
}
