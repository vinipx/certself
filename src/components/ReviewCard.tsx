import React, { useState } from 'react';
import { correctSet, isRight, letter } from '../lib/shared';
import type { Question } from '../lib/types';
import { Explanation, Rich } from './QuestionParts';

/** One answered question, folded until you open it. */
export default function ReviewCard({ q, selected, num }: { q: Question; selected: number[]; num: number }) {
  const [open, setOpen] = useState(false);
  const kind = selected.length === 0 ? 'unanswered' : isRight(q, selected) ? 'correct' : 'wrong';
  const list = (idx: number[]) => [...idx].sort((a, b) => a - b).map(i => `${letter(i)}. ${q.options[i]}`).join(' | ');
  return (
    <div className={`mock-answer-card ${kind}`}>
      <button className="mock-answer-card-header" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span className="mock-answer-q-num">Q{num}</span>
        <span className="mock-answer-q-text"><Rich text={q.text} /></span>
        <span className="mock-answer-card-toggle">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="mock-answer-card-body">
          <div className={`mock-user-choice ${kind === 'correct' ? '' : kind}`}>
            {selected.length ? <>Your answer: <strong><Rich text={list(selected)} /></strong></> : 'Not answered'}
          </div>
          {kind !== 'correct' && <div className="mock-correct-answer">Correct answer: <strong><Rich text={list(correctSet(q))} /></strong></div>}
          <Explanation q={q} selected={selected} />
        </div>
      )}
    </div>
  );
}
