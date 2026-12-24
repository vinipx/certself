import React from 'react';
import FlashcardDeck from '../components/FlashcardDeck';
import PageShell from '../components/PageShell';
import { labelsFor, plural } from '../lib/shared';
import type { Flashcard, TrackData } from '../lib/types';

export default function FlashcardsPage({ data, items }: { data: TrackData; items: Flashcard[] }) {
  const labels = labelsFor(data.track);
  return (
    <PageShell data={data} title={`Flashcards: ${data.track.name}`} heading="Flashcards" lead={`${plural(items.length, 'card')}, sorted by ${labels.domain.toLowerCase()}. Say the answer to yourself, then flip.`}>
      <FlashcardDeck items={items} />
    </PageShell>
  );
}
