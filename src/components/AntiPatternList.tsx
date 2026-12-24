import React, { useState } from 'react';
import type { AntiPattern } from '../lib/types';
import { EmptyBank, Rich } from './QuestionParts';

/** Used inside study-guide pages: <AntiPatternList items={items} /> */
export default function AntiPatternList({ items }: { items: AntiPattern[] }) {
  const [open, setOpen] = useState<number | null>(items[0]?.id ?? null);
  if (items.length === 0) return <EmptyBank what="entries" />;
  return (
    <div>
      {items.map(ap => (
        <div key={ap.id} className="ap">
          <button className="ap-head" aria-expanded={open === ap.id} onClick={() => setOpen(open === ap.id ? null : ap.id)}>
            <span><Rich text={ap.title} /></span><span className="ap-sign" aria-hidden>{open === ap.id ? '−' : '+'}</span>
          </button>
          {open === ap.id && (
            <div className="ap-body">
              <div><div className="ap-label">Why it goes wrong</div><p><Rich text={ap.why} /></p></div>
              <div><div className="ap-label">What to do instead</div><p><Rich text={ap.correct} /></p></div>
              <div><div className="ap-label">How to spot it</div><p><Rich text={ap.examTip} /></p></div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
