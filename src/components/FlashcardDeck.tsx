import React, { useState, useEffect, useCallback } from 'react';
import DomainFilter from './DomainFilter';
import { EmptyBank, Rich } from './QuestionParts';
import { useTrack } from '../lib/track';
import type { Flashcard } from '../lib/types';

export default function FlashcardDeck({ items: flashcards }: { items: Flashcard[] }) {
  const { domainById, domainClass } = useTrack();
  const [domainFilter, setDomainFilter] = useState<number | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(new Set([0]));

  const cards = domainFilter
    ? flashcards.filter(c => c.domain === domainFilter)
    : flashcards;

  const card = cards[index] ?? cards[0];

  const go = useCallback((dir: number) => {
    setFlipped(false);
    setTimeout(() => {
      setIndex(i => {
        const next = (i + dir + cards.length) % cards.length;
        setSeen(s => new Set([...s, next]));
        return next;
      });
    }, 150);
  }, [cards.length]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Leave Space alone on a focused button, link or field.
      if (e.target instanceof Element && e.target.closest('button, a, input')) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === ' ') { e.preventDefault(); setFlipped(f => !f); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [go]);

  // Reset index when filter changes
  useEffect(() => {
    setIndex(0);
    setFlipped(false);
    setSeen(new Set([0]));
  }, [domainFilter]);

  const progress = Math.round((seen.size / cards.length) * 100);

  if (!card) {
    return (
      <div className="narrow">
        <DomainFilter value={domainFilter} onChange={setDomainFilter} />
        <EmptyBank what="flashcards" />
      </div>
    );
  }

  return (
    <div className="narrow">
      <DomainFilter value={domainFilter} onChange={setDomainFilter} />

      {/* Progress */}
      <div className="quiz-meta">
        <span className="quiz-score">
          Card {Math.min(index + 1, cards.length)} of {cards.length}
        </span>
        <span className={`domain-badge ${domainClass(card.domain)}`}>
          {domainById(card.domain).name}
        </span>
      </div>
      <div className="quiz-progress-bar">
        <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Card */}
      <div
        className="flashcard-container"
        onClick={() => setFlipped(f => !f)}
        role="button"
        tabIndex={0}
        aria-label={flipped ? 'Card answer (click to see question)' : 'Card question (click to see answer)'}
        onKeyDown={e => e.key === 'Enter' && setFlipped(f => !f)}
      >
        <div
          className={`flashcard${flipped ? ' flipped' : ''}`}
        >
          <div className="flashcard-face flashcard-front">
            <div>
              <div className="flashcard-text"><Rich text={card.front} /></div>
            </div>
          </div>
          <div className="flashcard-face flashcard-back">
            <div>
              <div className="flashcard-text">
                <Rich text={card.back} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="actions" style={{ justifyContent: 'center' }}>
        <button className="button button--secondary" onClick={() => go(-1)}>Previous</button>
        <button className="button button--secondary" onClick={() => setFlipped(f => !f)}>
          {flipped ? 'Show question' : 'Flip card'}
        </button>
        <button className="button button--primary" onClick={() => go(1)}>Next</button>
      </div>

      <p className="flashcard-hint">Space flips the card. The arrow keys move between cards.</p>
    </div>
  );
}
