import React from 'react';
import { useTrack } from '../lib/track';

export default function DomainFilter({ value, onChange }: { value: number | null; onChange: (d: number | null) => void }) {
  const { track, labels } = useTrack();
  return (
    <div className="filter-tabs">
      <button aria-pressed={value === null} className={`filter-tab${value === null ? ' active' : ''}`} onClick={() => onChange(null)}>
        All {labels.domains.toLowerCase()}
      </button>
      {track.domains.map(d => (
        <button key={d.id} aria-pressed={value === d.id} title={d.name} className={`filter-tab${value === d.id ? ' active' : ''}`} onClick={() => onChange(d.id)}>
          {labels.domain} {d.id}
        </button>
      ))}
    </div>
  );
}
