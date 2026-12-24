import React from 'react';
import Link from '@docusaurus/Link';
import Bar from '../components/Bar';
import Milestones from '../components/Milestones';
import MockHistory from '../components/MockHistory';
import PageShell from '../components/PageShell';
import Readiness from '../components/Readiness';
import ProgressView from '../components/ProgressView';
import Sky from '../components/Sky';
import { domainSky } from '../components/StarMap';
import { useCert } from '../lib/catalog';
import { summarize, useProgress } from '../lib/progress';
import { labelsFor, plural } from '../lib/shared';
import type { TrackData } from '../lib/types';

export default function TrackHome({ data }: { data: TrackData }) {
  const { track, id, providerName, counts } = data;
  const cert = useCert(id);
  const progress = useProgress(id);
  const s = summarize(cert, progress);
  const labels = labelsFor(track);
  const pass = track.assessment.passPercent;
  const tools = [
    { show: 1, to: 'study-guide/intro', title: 'Study guide', desc: `A closer look at each of the ${track.domains.length} ${labels.domains.toLowerCase()}` },
    { show: counts.flashcards, to: 'flashcards', title: 'Flashcards', desc: `${plural(counts.flashcards, 'card')} to build recall` },
    { show: counts.antiPatterns, to: 'study-guide/anti-patterns', title: labels.antiPatterns, desc: plural(counts.antiPatterns, 'tempting wrong answer') },
    { show: counts.questions, to: 'quiz', title: 'Practice quiz', desc: `${plural(counts.questions, 'question')}, each explained` },
    { show: counts.questions, to: 'mock', title: labels.mock, desc: `${track.assessment.questions} questions in ${track.assessment.minutes} minutes` },
    { show: counts.cheatsheet, to: 'cheatsheet', title: 'Cheat sheet', desc: `${plural(counts.cheatsheet, 'short entry', 'short entries')} for a last review` },
  ].filter(t => t.show);

  const lead = !s.answered ? track.summary
    : s.readiness >= pass ? 'You are past the pass line. A mock exam is the best way to confirm it.'
      : `You are ${plural(pass - s.readiness, 'point')} from the pass line.${s.focus ? ` ${s.focus.name} would move you most.` : ''}`;
  return (
    <PageShell data={data} title={track.name} lead={track.summary}>
      <section className="band bleed"><Sky />
        <div className="wrap band__grid">
          <div>
            <div className="crumbs"><Link to={`/${id.split('/')[0]}`}>{providerName}</Link>{track.version && ` · ${track.version}`}</div>
            <h1>{track.name}</h1>
            <p>{lead}</p>
            {counts.questions > 0 && s.answered > 0 && <Readiness value={s.readiness} pass={pass} />}
            <div className="actions">
              {counts.questions > 0 && (
                <Link className="button button--primary button--lg" to={`/${id}/quiz?round=1${s.answered && s.focus ? `&domain=${s.focus.id}` : ''}`}>
                  {s.answered ? 'Start a round' : 'Try ten questions'}
                </Link>
              )}
              <Link className="button button--secondary button--lg" to={s.answered ? `/${id}/mock` : `/${id}/study-guide/intro`}>{s.answered ? labels.mock : 'Start reading'}</Link>
            </div>
          </div>
          <ProgressView
            sky={domainSky(s.domains, undefined, d => `/${id}/study-guide/${track.domains.find(x => x.id === d)!.docs[0]}`)}
            gauge={{ value: s.readiness, pass }}
          />
        </div>
      </section>

      <div className="split-2 section">
        <section>
          <h2>{labels.domains}</h2>
          {s.domains.map((d, i) => (
            <Link key={d.id} className="domain-row" to={`/${id}/study-guide/${track.domains[i].docs[0]}`}>
              <div className="split"><strong>{d.name}</strong><span>{d.answered ? `${d.mastery}%` : ''}</span></div>
              <Bar value={d.mastery} pass={pass} />
              <div className="muted">{d.level}, {d.weight}% of the exam</div>
            </Link>
          ))}
          <details className="how-score">
            <summary>How readiness works</summary>
            <p>
              Mastery of a {labels.domain.toLowerCase()} is your share of right answers, using your latest answer to each question. It counts in full once you have
              answered as many questions as the real exam asks about it. Readiness is the average, weighted like the exam. It is a guide to your
              preparation, not a predicted score.
            </p>
          </details>
          {s.ceiling < 100 && counts.questions > 0 && (
            <p className="disclaimer">This question bank is still growing, so readiness can reach {s.ceiling}% for now.</p>
          )}
        </section>
        <div>
          {progress.mocks.length > 0 && (
            <section className="panel">
              <h2>{labels.mock}s</h2>
              <p>Your best is {s.bestMock}%.</p>
              <MockHistory mocks={progress.mocks} pass={pass} />
            </section>
          )}
          <section className={progress.mocks.length ? 'section' : undefined}><h2>Milestones</h2><Milestones cert={cert} progress={progress} /></section>
        </div>
      </div>

      <section className="section">
        <h2>Ways to study</h2>
        <div className="tools">
          {tools.map(t => <Link key={t.to} to={`/${id}/${t.to}`}><strong>{t.title}</strong><span className="muted">{t.desc}</span></Link>)}
        </div>
      </section>
      <p className="disclaimer">{track.disclaimer}</p>
    </PageShell>
  );
}
