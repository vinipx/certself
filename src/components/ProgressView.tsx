import React from 'react';
import { useProgressView } from '../lib/preferences';
import Gauge from './Gauge';
import StarMap, { type Constellation } from './StarMap';

/** The same progress, two ways: the star map first, the gauge one tap away. */
export default function ProgressView({ sky, gauge, note }: {
  sky: Constellation[]; gauge: { value: number; pass: number; from?: number; caption?: string }; note?: string;
}) {
  const [view, setView] = useProgressView();
  return (
    <div className="progress-view">
      <div className="view-switch" role="group" aria-label="Show progress as">
        <button aria-pressed={view === 'map'} onClick={() => setView('map')}>Star map</button>
        <button aria-pressed={view === 'gauge'} onClick={() => setView('gauge')}>Gauge</button>
      </div>
      <div className="progress-view__body">{view === 'map' ? <StarMap items={sky} /> : <Gauge {...gauge} />}</div>
      {note && <p className="band__note">{note}</p>}
    </div>
  );
}
