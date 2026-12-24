import React, { useEffect, useState } from 'react';

const at = (share: number, r: number) => {
  const a = Math.PI * (1 + share);
  return [250 + r * Math.cos(a), 250 + r * Math.sin(a)].map(n => n.toFixed(1)).join(' ');
};
const ARC = `M${at(0, 196)}A196 196 0 0 1 ${at(1, 196)}`;
const TICKS = Array.from({ length: 41 }, (_, i) => `M${at(i / 40, 166)}L${at(i / 40, i % 10 ? 158 : 150)}`).join('');

/** Readiness as a dial, against the pass line. `from` shows what the last round added. */
export default function Gauge({ value, pass, from = value, caption = 'percent ready' }: { value: number; pass: number; from?: number; caption?: string }) {
  // Sweep up from zero, then ease on whenever the value changes.
  const [shown, setShown] = useState(0);
  useEffect(() => { const id = setTimeout(() => setShown(value), 80); return () => clearTimeout(id); }, [value]);
  const [labelX, labelY] = at(pass / 100, 234).split(' ').map(Number);
  return (
    <svg className="dial" viewBox="0 -6 500 280" role="img" aria-label={`${value} ${caption}. The pass line is ${pass} percent.`}>
      <g fill="none" strokeWidth="26">
        <path className="dial__track" d={ARC} />
        {shown > 0 && value > from && <path className="dial__gain" d={ARC} pathLength={100} strokeDasharray={`${shown} 200`} />}
        <path className="dial__fill" d={ARC} pathLength={100} strokeDasharray={`${Math.min(from, shown)} 200`} />
      </g>
      <path className="dial__ticks" d={TICKS} />
      <path className="dial__pass" d={`M${at(pass / 100, 174)}L${at(pass / 100, 220)}`} />
      <text x={Math.min(labelX, 432)} y={labelY} textAnchor={pass < 45 ? 'end' : pass < 55 ? 'middle' : 'start'} fontSize="18" fontWeight="600">Pass {pass}</text>
      <text x="250" y="226" textAnchor="middle" className="dial__value">{value}</text>
      <text x="250" y="262" textAnchor="middle" fontSize="20">{caption}</text>
    </svg>
  );
}
