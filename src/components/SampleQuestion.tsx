import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import { useCatalog } from '../lib/catalog';
import type { Sample } from '../lib/types';
import { Explanation, Options, QuestionStem } from './QuestionParts';

/** A real question on the home page, so people can feel the product before choosing anything. */
export default function SampleQuestion({ samples }: { samples: Sample[] }) {
  const { tracks } = useCatalog();
  const [at, setAt] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const { id, question } = samples[at];
  const answered = selected.length > 0;
  return (
    <section className="sample" aria-label="Sample question">
      <div className="sample-head">
        <span className="muted">Try one</span>
        <div className="filter-tabs">
          {samples.slice(0, 3).map((s, i) => (
            <button key={s.id} aria-pressed={i === at} className={`filter-tab${i === at ? ' active' : ''}`} onClick={() => { setAt(i); setSelected([]); }}>
              {tracks.find(t => t.id === s.id)!.providerName}
            </button>
          ))}
        </div>
      </div>
      <QuestionStem q={question} />
      <Options q={question} selected={selected} reveal={answered} onPick={i => setSelected([i])} />
      {answered && (
        <>
          <Explanation q={question} selected={selected} brief />
          <div className="actions" style={{ marginTop: '1.1rem' }}><Link to={`/${id}/quiz?round=1`}>Take a round of ten</Link></div>
        </>
      )}
    </section>
  );
}
