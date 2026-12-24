import React from 'react';
import MockExam from '../components/MockExam';
import PageShell from '../components/PageShell';
import { labelsFor, plural } from '../lib/shared';
import type { Question, TrackData } from '../lib/types';

export default function MockPage({ data, items }: { data: TrackData; items: Question[] }) {
  const labels = labelsFor(data.track);
  return (
    <PageShell data={data} title={`${labels.mock}: ${data.track.name}`} heading={labels.mock} lead={`The real thing is ${plural(data.track.assessment.questions, 'question')} in ${data.track.assessment.minutes} minutes, weighted by ${labels.domain.toLowerCase()}. Rehearse it here as often as you like.`}>
      <MockExam items={items} />
    </PageShell>
  );
}
