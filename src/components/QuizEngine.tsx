import React, { useEffect, useMemo, useState } from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { useCert } from '../lib/catalog';
import { progressNow, saveAnswers, useProgress, type TrackProgress } from '../lib/progress';
import { correctSet, isMulti, isRight, pick, shuffle } from '../lib/shared';
import { useTrack } from '../lib/track';
import type { Question } from '../lib/types';
import { EmptyBank, Explanation, Options, QuestionBadges, QuestionStem } from './QuestionParts';
import RoundResult, { Steps, type Answered } from './RoundResult';

type Round = { items: Question[]; done: Answered[]; selected: number[]; revealed: boolean; finished: boolean; before: TrackProgress };
const ROUND = 10;

/** Toggle a value, but never leave the set empty. */
function toggled<T>(set: Set<T>, v: T): Set<T> {
  const next = new Set(set);
  if (next.has(v) && next.size > 1) next.delete(v); else next.add(v);
  return next;
}

/** New and missed questions first, so a round is never a repeat of what you already know. */
function draw(pool: Question[], size: number, { answers }: TrackProgress) {
  const known = (q: Question) => answers[q.id]?.[1] === 1;
  return shuffle([...shuffle(pool.filter(q => !known(q))), ...shuffle(pool.filter(known))].slice(0, size));
}

export default function QuizEngine({ items: questions }: { items: Question[] }) {
  const { id, track, labels, domainClass, to } = useTrack();
  const cert = useCert(id);
  const progress = useProgress(id);
  const { search } = useLocation();
  const [domains, setDomains] = useState(() => new Set(track.domains.map(d => d.id)));
  const [levels, setLevels] = useState(() => new Set(track.levels.map(l => l.id)));
  const [size, setSize] = useState(ROUND);
  const [round, setRound] = useState<Round | null>(null);

  const pool = useMemo(
    () => questions.filter(q => domains.has(q.domain) && levels.has(q.level)),
    [questions, domains, levels],
  );
  const start = (from: Question[], n: number) => {
    const before = progressNow(id);
    setRound({ items: draw(from, n, before), done: [], selected: [], revealed: false, finished: false, before });
    window.scrollTo(0, 0);
  };

  // Links such as quiz?round=1&domain=4 go straight into a short round.
  useEffect(() => {
    const params = new URLSearchParams(search);
    if (!params.has('round')) return;
    const wanted = track.domains.find(d => d.id === Number(params.get('domain')));
    const from = wanted ? questions.filter(q => q.domain === wanted.id) : questions;
    if (wanted) setDomains(new Set([wanted.id]));
    if (from.length) start(from, ROUND);
  }, [search]);

  if (questions.length === 0) return <EmptyBank what="questions" />;

  if (round?.finished) {
    return (
      <div className="running">
        <RoundResult
          cert={cert} before={round.before} after={progress} rows={round.done}
          actions={(
            <>
              <button className="button button--primary" onClick={() => start(pool, size)}>Another round</button>
              <Link className="button button--secondary" to={to()}>Done for now</Link>
            </>
          )}
        />
      </div>
    );
  }

  if (round) {
    const { items, done, selected, revealed } = round;
    const at = revealed ? done.length - 1 : done.length;
    const q = items[at];
    const reveal = (picked: number[]) => {
      saveAnswers(id, [{ question: q.id, domain: q.domain, right: isRight(q, picked) }]);
      setRound({ ...round, selected: picked, revealed: true, done: [...done, { q, selected: picked }] });
    };
    const onPick = (i: number) => {
      const picked = pick(q, selected, i);
      if (isMulti(q)) setRound({ ...round, selected: picked }); else reveal(picked);
    };
    const last = at + 1 >= items.length;
    const next = () => {
      setRound(last ? { ...round, finished: true } : { ...round, selected: [], revealed: false });
      window.scrollTo(0, 0);
    };
    return (
      <div className="quiz-container running">
        {items.length <= 25
          ? <Steps results={items.map((_, i) => (done[i] ? isRight(done[i].q, done[i].selected) : null))} />
          : <div className="quiz-progress-bar"><div className="quiz-progress-fill" style={{ width: `${(done.length / items.length) * 100}%` }} /></div>}
        <div className="quiz-meta">
          <div className="actions" style={{ gap: 8 }}><QuestionBadges q={q} /></div>
          <span className="quiz-score">{at + 1} of {items.length}</span>
        </div>
        <div className="question-card">
          <QuestionStem q={q} />
          <Options q={q} selected={selected} reveal={revealed} onPick={onPick} />
          {revealed && <Explanation q={q} selected={selected} />}
        </div>
        <div className="actions quiz-foot">
          {done.length > 0 && !last && <button className="button button--link" onClick={() => setRound({ ...round, finished: true })}>Finish here</button>}
          {!revealed && isMulti(q) && (
            <button className="button button--primary" disabled={selected.length < correctSet(q).length} onClick={() => reveal(selected)}>Check answer</button>
          )}
          {revealed && <button className="button button--primary" onClick={next}>{last ? 'See results' : 'Next question'}</button>}
        </div>
      </div>
    );
  }

  const sizes = [ROUND, 25].filter(n => n < pool.length);
  const chosen = sizes.includes(size) ? size : pool.length;
  return (
    <div className="quiz-setup">
      <p className="mock-section-label">Round length</p>
      <div className="filter-tabs">
        {[...sizes, pool.length].map((n, i) => (
          <button key={n} aria-pressed={chosen === n} className={`filter-tab${chosen === n ? ' active' : ''}`} onClick={() => setSize(i < sizes.length ? n : Infinity)}>
            {i < sizes.length ? `${n} questions` : `All ${n}`}
          </button>
        ))}
      </div>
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
      <button className="button button--primary button--lg" onClick={() => start(pool, chosen)} disabled={pool.length === 0}>Start round</button>
    </div>
  );
}
