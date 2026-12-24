import React, { useMemo, useState } from 'react';
import { correctSet, isMulti, isRight, pick, plural, shuffle } from '../lib/shared';
import { useTrack } from '../lib/track';
import type { Question } from '../lib/types';
import { EmptyBank, Explanation, Options, QuestionBadges, QuestionStem } from './QuestionParts';

type Quiz = { items: Question[]; current: number; score: number; answered: number; selected: number[]; revealed: boolean; finished: boolean };

/** Toggle a value, but never leave the set empty. */
function toggled<T>(set: Set<T>, v: T): Set<T> {
  const next = new Set(set);
  if (next.has(v) && next.size > 1) next.delete(v); else next.add(v);
  return next;
}

export default function QuizEngine({ items: questions }: { items: Question[] }) {
  const { track, labels, domainClass } = useTrack();
  const [domains, setDomains] = useState(() => new Set(track.domains.map(d => d.id)));
  const [levels, setLevels] = useState(() => new Set(track.levels.map(l => l.id)));
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const pass = track.assessment.passPercent;

  const pool = useMemo(
    () => questions.filter(q => domains.has(q.domain) && levels.has(q.level)),
    [questions, domains, levels],
  );

  const start = () => setQuiz({
    items: shuffle(pool), current: 0, score: 0, answered: 0, selected: [], revealed: false, finished: false,
  });

  if (questions.length === 0) return <EmptyBank what="questions" />;

  if (quiz?.finished) {
    const pct = Math.round((quiz.score / quiz.items.length) * 100);
    const ok = pct >= pass;
    return (
      <div className="quiz-container">
        <div className="question-card quiz-done">
          <div className="big-score">
            {quiz.score}/{quiz.items.length}
          </div>
          <div className={`mock-pass-badge ${ok ? 'pass' : 'fail'}`}>
            {pct}%. {ok ? `You reached the ${pass}% pass line` : `Not at the ${pass}% pass line yet`}
          </div>
          <p className="muted" style={{ margin: '1.25rem 0 2rem' }}>
            {ok ? 'Nicely done. This material is settling in.' : 'Take a break, or go again whenever you like.'}
          </p>
          <div className="actions" style={{ justifyContent: 'center' }}>
            <button className="button button--primary" onClick={start}>Retry same filters</button>
            <button className="button button--secondary" onClick={() => setQuiz(null)}>Change filters</button>
          </div>
        </div>
      </div>
    );
  }

  if (quiz) {
    const q = quiz.items[quiz.current];
    const reveal = (selected: number[]) => setQuiz({
      ...quiz, selected, revealed: true, answered: quiz.answered + 1, score: quiz.score + (isRight(q, selected) ? 1 : 0),
    });
    const onPick = (i: number) => {
      const selected = pick(q, quiz.selected, i);
      if (isMulti(q)) setQuiz({ ...quiz, selected }); else reveal(selected);
    };
    const last = quiz.current + 1 >= quiz.items.length;
    return (
      <div className="quiz-container">
        <div className="quiz-progress-bar">
          <div className="quiz-progress-fill" style={{ width: `${(quiz.current / quiz.items.length) * 100}%` }} />
        </div>
        <div className="quiz-meta">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}><QuestionBadges q={q} /></div>
          <span className="quiz-score">{quiz.score}/{quiz.answered} correct · Q{quiz.current + 1}/{quiz.items.length}</span>
        </div>
        <div className="question-card">
          <QuestionStem q={q} />
          <Options q={q} selected={quiz.selected} reveal={quiz.revealed} onPick={onPick} />
          {quiz.revealed && <Explanation q={q} selected={quiz.selected} />}
        </div>
        <div style={{ textAlign: 'right', marginTop: '0.5rem' }}>
          {!quiz.revealed && isMulti(q) && (
            <button className="button button--primary" disabled={quiz.selected.length < correctSet(q).length} onClick={() => reveal(quiz.selected)}>
              Check answer
            </button>
          )}
          {quiz.revealed && (
            <button
              className="button button--primary"
              onClick={() => setQuiz(last ? { ...quiz, finished: true } : { ...quiz, current: quiz.current + 1, selected: [], revealed: false })}
            >
              {last ? 'See results' : 'Next question'}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-setup">
      <p className="mock-section-label">Level</p>
      <div className="filter-tabs">
        {track.levels.map(l => (
          <button key={l.id} title={l.tests} aria-pressed={levels.has(l.id)} className={`filter-tab${levels.has(l.id) ? ' active' : ''}`} onClick={() => setLevels(s => toggled(s, l.id))}>
            {l.label}
          </button>
        ))}
      </div>
      <p className="mock-section-label">{labels.domain}</p>
      <div className="filter-tabs stack">
        {track.domains.map(d => (
          <button key={d.id} aria-pressed={domains.has(d.id)} className={`filter-tab${domains.has(d.id) ? ' active' : ''}`} onClick={() => setDomains(s => toggled(s, d.id))}>
            <span className={`domain-badge ${domainClass(d.id)}`} style={{ marginRight: 8 }}>{d.id}</span>{d.name}
          </button>
        ))}
      </div>
      <button className="button button--primary button--lg" onClick={start} disabled={pool.length === 0}>
        Start quiz ({plural(pool.length, 'question')})
      </button>
    </div>
  );
}
