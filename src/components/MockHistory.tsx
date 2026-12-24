import React from 'react';
import type { MockScore } from '../lib/progress';

export default function MockHistory({ mocks, pass }: { mocks: MockScore[]; pass: number }) {
  const shown = mocks.slice(-6);
  const best = Math.max(...mocks.map(m => m.percent));
  return (
    <div className="history">
      <div className="history__pass" style={{ bottom: `${pass}%` }}><span>Pass {pass}</span></div>
      {shown.map((m, i) => (
        <div key={m.at} className={`history__bar${m.percent === best && shown.findIndex(x => x.percent === best) === i ? ' best' : ''}`} style={{ height: `${Math.max(m.percent, 2)}%` }}
          title={new Date(m.at).toLocaleDateString()}>
          <span>{m.percent}</span>
        </div>
      ))}
    </div>
  );
}
