import React from 'react';
import { useTrack } from '../lib/track';

export default function ExamStats() {
  const { track, labels, counts } = useTrack();
  const a = track.assessment;
  const stats: [string, string][] = [
    [String(a.questions), track.kind === 'certification' ? 'Exam questions' : 'Assessment questions'],
    [String(track.domains.length), labels.domains],
    [a.passLabel, 'Passing score'],
    [String(a.minutes), 'Minutes'],
    [String(counts.questions), 'Practice questions'],
    [String(counts.flashcards), 'Flashcards'],
  ];
  return (
    <div className="stats-bar">
      {stats.map(([value, label]) => (
        <div key={label} className="stat-item">
          <div className="stat-value">{value}</div>
          <div className="stat-label">{label}</div>
        </div>
      ))}
    </div>
  );
}
