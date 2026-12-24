import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { correctSet, drawMock, isMulti, isRight, pick, planMock, plural, shuffle } from '../lib/shared';
import { useTrack } from '../lib/track';
import type { Question } from '../lib/types';
import { useCert } from '../lib/catalog';
import { saveAnswers, summarize, useProgress } from '../lib/progress';
import MockHistory from './MockHistory';
import { EmptyBank, Explanation, Options, QuestionBadges, QuestionStem } from './QuestionParts';
import Readiness from './Readiness';
import ReviewCard from './ReviewCard';
import ProgressView from './ProgressView';
import Sky from './Sky';
import { domainSky } from './StarMap';

type Mode = 'simulated' | 'full';
/** exam: nothing is revealed until you submit. study: each answer is explained as you go. */
type Feedback = 'exam' | 'study';
type Status = { selected: number[]; flagged: boolean; locked: boolean };
type Run = { mode: Mode; feedback: Feedback; items: Question[]; statuses: Status[]; startedAt: number };
type State =
  | { screen: 'setup' }
  | ({ screen: 'exam'; current: number; warn: boolean } & Run)
  | ({ screen: 'results'; elapsedMs: number } & Run);

type Plan = ReturnType<typeof planMock>;

function formatTime(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  const p = (n: number) => String(n).padStart(2, '0');
  return s >= 3600 ? `${Math.floor(s / 3600)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}` : `${p(Math.floor(s / 60))}:${p(s % 60)}`;
}

/** Reads the wall clock on every tick, so a throttled background tab cannot stretch the exam. */
function Timer({ mode, duration, startedAt, onExpire }: { mode: Mode; duration: number; startedAt: number; onExpire: () => void }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, []);
  const elapsed = now - startedAt;
  const countdown = mode === 'simulated';
  const expired = countdown && elapsed >= duration;
  useEffect(() => { if (expired) onExpire(); }, [expired, onExpire]);
  const shown = countdown ? duration - elapsed : elapsed;
  return (
    <div className={`mock-timer${countdown && shown < duration / 12 ? ' low' : ''}`} title={countdown ? 'Time remaining' : 'Elapsed time'}>
      {formatTime(shown)}
    </div>
  );
}

function Setup({ plan, bank, onStart }: { plan: Plan; bank: Question[]; onStart: (m: Mode, f: Feedback) => void }) {
  const { track, labels, domainClass } = useTrack();
  const [feedback, setFeedback] = useState<Feedback>('exam');
  const short = plan.size < track.assessment.questions;
  const modes: [Feedback, string, string][] = [
    ['exam', 'Exam mode', 'No feedback until you submit'],
    ['study', 'Study mode', 'See the explanation after each answer'],
  ];
  return (
    <div className="mock-setup-container">
      {short && (
        <p className="bank-warning">
          The question bank does not fill a full-length run yet, so this one is scaled down to {plural(plan.size, 'question')} in {plural(plan.minutes, 'minute')} at the same pace.
        </p>
      )}
      <div className="mock-feedback-toggle">
        <p className="mock-section-label">Answer feedback</p>
        <div className="mock-feedback-options">
          {modes.map(([id, title, desc]) => (
            <button key={id} aria-pressed={feedback === id} className={`mock-feedback-btn${feedback === id ? ' active' : ''}`} onClick={() => setFeedback(id)}>
              <strong>{title}</strong><span>{desc}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mock-mode-cards">
        <button className="mock-mode-card" onClick={() => onStart('simulated', feedback)}>
          <div className="mock-mode-title">Simulated run</div>
          <div className="mock-mode-desc">{plural(plan.size, 'question')} · {plan.minutes}-minute countdown · weighted by {labels.domain.toLowerCase()}</div>
          <ul className="mock-mode-bullets">
            <li>Submits by itself when time runs out</li>
            {feedback === 'exam' && <li>Counts as a mock score</li>}
            <li>{track.assessment.passPercent}% pass line on the results</li>
          </ul>
          <span className="button button--primary">Start simulated run</span>
        </button>
        <button className="mock-mode-card" onClick={() => onStart('full', feedback)}>
          <div className="mock-mode-title">Full practice</div>
          <div className="mock-mode-desc">All {plural(bank.length, 'question')} · no time limit</div>
          <ul className="mock-mode-bullets">
            <li>Shuffled on every run</li>
            <li>Shows elapsed time only</li>
          </ul>
          <span className="button button--secondary">Start full practice</span>
        </button>
      </div>
      <p className="mock-section-label">How a simulated run is drawn</p>
      <p>
        {plan.hardest === plan.size
          ? `Every question is at the hardest level, ${plan.level.label}.`
          : `${plan.hardest} of ${plural(plan.size, 'question')} are at the hardest level, ${plan.level.label}. Easier ones fill the rest, so expect the real thing to be harder.`}
        {' '}Questions you haven't answered come first.
      </p>
      {plan.rows.map(({ domain: d, target, available }) => (
        <div key={d.id} className="mock-domain-row">
          <span className={`domain-badge ${domainClass(d.id)}`}>{d.id}</span>
          <span className="mock-domain-name">{d.name}</span>
          <span className="mock-domain-weight">{d.weight}%</span>
          <span className="mock-domain-count">{available < target ? `${available} of ${target}` : target}</span>
        </div>
      ))}
    </div>
  );
}

/** Only a timed run with no feedback on the way says something about the exam. */
const isScored = (r: Run) => r.mode === 'simulated' && r.feedback === 'exam';

function Results({ state, onRetake, onSetup }: { state: Extract<State, { screen: 'results' }>; onRetake: () => void; onSetup: () => void }) {
  const { id, track, labels, domainClass } = useTrack();
  const PASS = track.assessment.passPercent;
  const [showRight, setShowRight] = useState(false);
  const rows = state.items.map((q, i) => ({ q, selected: state.statuses[i].selected, num: i + 1, ok: isRight(q, state.statuses[i].selected) }));
  const right = rows.filter(r => r.ok);
  const wrong = rows.filter(r => !r.ok);
  const blank = rows.filter(r => r.selected.length === 0).length;
  const pct = Math.round((right.length / rows.length) * 100);
  const pass = pct >= PASS;
  const progress = useProgress(id);
  const { mocks } = progress;
  const sky = domainSky(summarize(useCert(id), progress).domains);
  const scored = isScored(state);
  const best = scored && mocks.every(m => m.percent <= pct);
  return (
    <div className="mock-results-container running">
      <section className="band bleed"><Sky />
        <div className="wrap band__grid">
          <div>
            <h1>{right.length} of {rows.length}. {pass ? 'You passed.' : best && mocks.length > 1 ? 'Your best so far.' : 'One more behind you.'}</h1>
            <p>
              {pass ? `That is at or above the ${PASS}% pass line.` : `Not at the ${PASS}% pass line yet. The ${labels.domains.toLowerCase()} below show where the points are.`}
            </p>
            <p className="band__meta">
              {formatTime(state.elapsedMs)} · {wrong.length - blank} missed{blank > 0 && ` · ${blank} unanswered`}
            </p>
            <Readiness value={pct} from={0} pass={PASS} caption={`On this ${labels.mock.toLowerCase()}`} />
            <div className="actions">
              <button className="button button--primary" onClick={onRetake}>Go again</button>
              <button className="button button--secondary" onClick={onSetup}>Done for now</button>
            </div>
          </div>
          <ProgressView sky={sky} gauge={{ value: pct, pass: PASS, caption: 'percent right' }} />
        </div>
      </section>
      {scored && mocks.length > 1 && (
        <div className="mock-domain-breakdown"><p className="mock-section-label">Your recent runs</p><MockHistory mocks={mocks} pass={PASS} /></div>
      )}
      <div className="mock-domain-breakdown">
        <p className="mock-section-label">By {labels.domain.toLowerCase()}</p>
        {track.domains.map(d => {
          const mine = rows.filter(r => r.q.domain === d.id);
          if (mine.length === 0) return null;
          const n = mine.filter(r => r.ok).length;
          const p = Math.round((n / mine.length) * 100);
          return (
            <div key={d.id} className="mock-domain-result-row">
              <span className={`domain-badge ${domainClass(d.id)}`}>{d.id}</span>
              <span className="mock-domain-result-name">{d.name}</span>
              <div className="quiz-progress-bar">
                <div className="quiz-progress-fill" style={{ width: `${p}%`, background: p >= PASS ? 'var(--prep-green)' : 'var(--prep-gold)' }} />
              </div>
              <span className="mock-domain-result-score">{n}/{mine.length} ({p}%)</span>
            </div>
          );
        })}
      </div>
      <div className="mock-review-section">
        <p className="mock-section-label">{wrong.length} to review</p>
        {wrong.length === 0
          ? <p style={{ color: 'var(--prep-green)' }}>Every answer was right.</p>
          : wrong.map(r => <ReviewCard key={r.q.id} {...r} />)}
      </div>
      {right.length > 0 && (
        <div className="mock-review-section">
          <button className="mock-expand-toggle" aria-expanded={showRight} onClick={() => setShowRight(s => !s)}>
            {showRight ? 'Hide' : 'Show'} {plural(right.length, 'correct answer')}
          </button>
          {showRight && right.map(r => <ReviewCard key={r.q.id} {...r} />)}
        </div>
      )}
    </div>
  );
}

export default function MockExam({ items: bank }: { items: Question[] }) {
  const { id, track } = useTrack();
  const plan = useMemo(() => planMock(track, bank), [track, bank]);
  const { answers } = useProgress(id);
  const duration = plan.minutes * 60_000;
  const [state, setState] = useState<State>({ screen: 'setup' });

  const start = (mode: Mode, feedback: Feedback) => {
    const items = mode === 'simulated' ? drawMock(track, bank, i => i in answers) : shuffle(bank);
    setState({
      screen: 'exam', mode, feedback, items, current: 0, warn: false, startedAt: Date.now(),
      statuses: items.map(() => ({ selected: [], flagged: false, locked: false })),
    });
  };

  const finish = useCallback(() => setState(s => {
    if (s.screen !== 'exam') return s;
    const spent = Date.now() - s.startedAt;
    return {
      screen: 'results', mode: s.mode, feedback: s.feedback, items: s.items, statuses: s.statuses, startedAt: s.startedAt,
      elapsedMs: s.mode === 'simulated' ? Math.min(spent, duration) : spent,
    };
  }), [duration]);

  // Save once per run, when its results appear.
  const saved = useRef(0);
  useEffect(() => {
    if (state.screen !== 'results' || saved.current === state.startedAt) return;
    saved.current = state.startedAt;
    const rows = state.items.map((q, i) => ({ q, selected: state.statuses[i].selected }));
    const right = rows.filter(r => isRight(r.q, r.selected)).length;
    saveAnswers(
      id,
      rows.filter(r => r.selected.length > 0).map(r => ({ question: r.q.id, domain: r.q.domain, right: isRight(r.q, r.selected) })),
      isScored(state) ? { percent: Math.round((right / rows.length) * 100), questions: rows.length } : undefined,
    );
  }, [id, state]);

  // Results replace a scrolled exam: start reading them from the top.
  useEffect(() => { if (state.screen === 'results') window.scrollTo(0, 0); }, [state.screen]);

  if (bank.length === 0) return <EmptyBank what="questions" />;
  if (state.screen === 'setup') return <Setup plan={plan} bank={bank} onStart={start} />;
  if (state.screen === 'results') {
    return <Results state={state} onRetake={() => start(state.mode, state.feedback)} onSetup={() => setState({ screen: 'setup' })} />;
  }

  const { items, statuses, current } = state;
  const study = state.feedback === 'study';
  const q = items[current];
  const st = statuses[current];
  // A choose-N question only counts as answered once N options are picked.
  const complete = (i: number) => statuses[i].selected.length === correctSet(items[i]).length;
  const answered = items.filter((_, i) => complete(i)).length;
  const missing = items.length - answered;
  const patch = (p: Partial<Status>) => setState({ ...state, statuses: statuses.map((s, i) => (i === current ? { ...s, ...p } : s)) });
  const go = (i: number) => setState({ ...state, current: i });

  const cell = (i: number) => {
    const s = statuses[i];
    if (i === current) return ' current';
    if (study && s.locked) return isRight(items[i], s.selected) ? ' study-correct' : ' study-wrong';
    if (s.flagged) return ' flagged';
    return complete(i) ? ' answered' : '';
  };

  return (
    <div className="mock-exam-layout running">
      <div className="mock-exam-topbar">
        <span className="mock-exam-progress-label">{answered}/{items.length} answered</span>
        <div className="quiz-progress-bar">
          <div className="quiz-progress-fill" style={{ width: `${(answered / items.length) * 100}%` }} />
        </div>
        <Timer mode={state.mode} duration={duration} startedAt={state.startedAt} onExpire={finish} />
      </div>
      <div className="mock-exam-body">
        <div className="mock-question-area">
          <div className="mock-question-header">
            <QuestionBadges q={q} />
            <span className="mock-exam-progress-label" style={{ marginLeft: 'auto' }}>{current + 1} / {items.length}</span>
          </div>
          <div className="question-card">
            <QuestionStem q={q} />
            <Options
              q={q} selected={st.selected} reveal={st.locked}
              onPick={i => patch({ selected: pick(q, st.selected, i), locked: study && !isMulti(q) })}
            />
            {study && !st.locked && isMulti(q) && (
              <button className="button button--primary" disabled={!complete(current)} onClick={() => patch({ locked: true })}>Check answer</button>
            )}
            {st.locked && <Explanation q={q} selected={st.selected} />}
          </div>
          <div className="mock-nav-row">
            <button className="button button--secondary" disabled={current === 0} onClick={() => go(current - 1)}>Previous</button>
            <button className={`mock-flag-btn${st.flagged ? ' flagged' : ''}`} aria-pressed={st.flagged} onClick={() => patch({ flagged: !st.flagged })}>
              {st.flagged ? 'Flagged' : 'Flag for review'}
            </button>
            <button className="button button--secondary" disabled={current === items.length - 1} onClick={() => go(current + 1)}>Next</button>
          </div>
        </div>
        <aside className="mock-palette">
          <p className="mock-palette-label">Questions</p>
          <div className="mock-palette-grid">
            {items.map((_, i) => (
              <button key={i} className={`mock-palette-cell${cell(i)}`} aria-label={`Go to question ${i + 1}`} onClick={() => go(i)}>{i + 1}</button>
            ))}
          </div>
          <div className="mock-palette-legend">
            {study ? (
              <>
                <span><span className="mock-legend-dot study-correct" /> Correct</span>
                <span><span className="mock-legend-dot study-wrong" /> Wrong</span>
              </>
            ) : <span><span className="mock-legend-dot answered" /> Answered</span>}
            <span><span className="mock-legend-dot flagged" /> Flagged</span>
            <span><span className="mock-legend-dot" /> Unanswered</span>
          </div>
          <button className="button button--primary mock-submit-btn" onClick={() => (missing > 0 ? setState({ ...state, warn: true }) : finish())}>Submit</button>
        </aside>
      </div>
      {state.warn && (
        <div className="mock-modal-overlay">
          <div className="mock-modal" role="dialog" aria-modal="true" aria-label="Unanswered questions">
            <p><strong>{plural(missing, 'question')} not fully answered.</strong> Anything incomplete is marked incorrect. Submit anyway?</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="button button--secondary" onClick={() => setState({ ...state, warn: false })}>Keep reviewing</button>
              <button className="button button--primary" onClick={finish}>Submit anyway</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
