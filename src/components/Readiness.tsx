import React, { useEffect, useState } from 'react';
import { useProgressView } from '../lib/preferences';

const TICKS = Array.from({ length: 21 }, (_, i) => i * 5);

/** The one number that matters, on a scale with the pass line. It steps aside when the gauge shows the same thing. `from` shows what the last round added. */
export default function Readiness({ value, pass, from = value, caption = 'Ready for the exam' }: {
  value: number; pass: number; from?: number; caption?: string;
}) {
  // Start at the old value, then ease to the new one.
  const [shown, setShown] = useState(from);
  useEffect(() => { const id = setTimeout(() => setShown(value), 250); return () => clearTimeout(id); }, [value]);
  const [view] = useProgressView();
  if (view === 'gauge') return null;
  return (
    <div className="readiness" role="img" aria-label={`${caption}: ${value}%. The pass line is ${pass}%.`}>
      <div className="readiness__head"><span className="readiness__value">{value}%</span><span>{caption}</span></div>
      <div className="readiness__scale">
        <div className="readiness__fill gain" style={{ width: `${shown}%` }} />
        <div className="readiness__fill" style={{ width: `${Math.min(from, shown)}%` }} />
        <div className="readiness__pass" style={{ left: `${pass}%` }}><span>Pass {pass}</span></div>
      </div>
      <div className="readiness__ticks">{TICKS.map(t => <i key={t} className={t % 25 ? undefined : 'major'} />)}</div>
    </div>
  );
}
