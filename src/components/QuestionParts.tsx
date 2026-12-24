import React from 'react';
import { correctSet, isMulti, isRight, letter } from '../lib/shared';
import { useTrack } from '../lib/track';
import type { Question } from '../lib/types';

/** Content is plain text, except that `backticks` mark code. */
export function Rich({ text }: { text: string }) {
  return <>{text.split(/`([^`]+)`/).map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))}</>;
}

export function QuestionBadges({ q }: { q: Question }) {
  const { labels, domainClass, levelById, levelClass } = useTrack();
  return (
    <>
      <span className={`domain-badge ${domainClass(q.domain)}`}>{labels.domain} {q.domain}</span>
      <span className={`level-badge ${levelClass(q.level)}`}>{levelById(q.level).label}</span>
    </>
  );
}

export function QuestionStem({ q }: { q: Question }) {
  return (
    <>
      {q.scenario && <div className="question-scenario"><Rich text={q.scenario} /></div>}
      <div className="question-text">
        <Rich text={q.text} />
        {isMulti(q) && <span className="question-choose"> (Choose {correctSet(q).length}.)</span>}
      </div>
    </>
  );
}

/** `reveal` shows right and wrong; otherwise only the current selection is marked. */
export function Options({ q, selected, reveal, onPick }: {
  q: Question; selected: number[]; reveal: boolean; onPick: (i: number) => void;
}) {
  const right = correctSet(q);
  return (
    <>
      {q.options.map((opt, i) => {
        let cls = 'option-btn';
        if (reveal && right.includes(i)) cls += ' correct';
        else if (reveal && selected.includes(i)) cls += ' wrong';
        else if (selected.includes(i)) cls += ' mock-selected';
        return (
          <button key={i} className={cls} onClick={() => onPick(i)} disabled={reveal} aria-pressed={selected.includes(i)}>
            <span className="option-letter">{letter(i)}</span><span><Rich text={opt} /></span>
          </button>
        );
      })}
    </>
  );
}

export function Explanation({ q, selected, brief }: { q: Question; selected: number[]; brief?: boolean }) {
  const ok = isRight(q, selected);
  const right = correctSet(q);
  const wrong = q.options.map((_, i) => i).filter(i => !right.includes(i));
  return (
    <div className="explanation-box">
      <div className="explanation-title">{ok ? 'That’s right' : `Not quite. The answer is ${right.map(letter).join(', ').replace(/, (\w)$/, ' and $1')}.`}</div>
      <p style={{ margin: 0 }}><Rich text={q.explanation} /></p>
      {!brief && q.wrongExplanations && (
        <ul className="wrong-explanations">
          {wrong.map((i, n) => <li key={i}><strong>{letter(i)}.</strong> <Rich text={q.wrongExplanations![n]} /></li>)}
        </ul>
      )}
      {!brief && q.refs.length > 0 && (
        <div className="ref-links">
          <div className="ref-links-label">Read more</div>
          {q.refs.map(ref => (
            <a key={ref.url} href={ref.url} target="_blank" rel="noopener noreferrer" className="ref-link">{ref.label}</a>
          ))}
        </div>
      )}
    </div>
  );
}

export function EmptyBank({ what }: { what: string }) {
  return <p className="empty-bank">No {what} in this track yet. Add some in the track folder and they appear here.</p>;
}
