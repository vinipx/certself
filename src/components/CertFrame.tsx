import React, { useEffect, useRef, type ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useCatalog } from '../lib/catalog';
import { accentCss } from '../lib/shared';

/** The certification's color and its own navigation, around every page that belongs to it. */
export default function CertFrame({ id, children }: { id: string; children: ReactNode }) {
  const entry = useCatalog().tracks.find(t => t.id === id)!;
  const { pathname } = useLocation();
  const root = useBaseUrl(`/${id}`);
  const { counts, labels } = entry;
  const links = [
    ['overview', 'Overview', 1],
    ['study-guide/intro', 'Study guide', 1],
    ['flashcards', 'Flashcards', counts.flashcards],
    ['quiz', 'Quiz', counts.questions],
    ['mock', labels.mock, counts.questions],
    ['cheatsheet', 'Cheat sheet', counts.cheatsheet],
  ] as const;
  const here = pathname.slice(root.length + 1).split('/')[0];
  // On phones the links scroll sideways: bring the current one into view.
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = strip.current?.querySelector<HTMLElement>('[aria-current]');
    if (el) strip.current!.scrollLeft = el.offsetLeft - (strip.current!.clientWidth - el.offsetWidth) / 2;
  }, [here]);
  return (
    <>
      <Head><style>{accentCss(entry.accent)}</style></Head>
      <nav className="cert-bar" aria-label={entry.name}>
        <div className="cert-bar__inner">
          <Link className="cert-bar__name" to={`/${id}`}><span className="cert-dot" />{entry.shortName}</Link>
          <div className="cert-bar__links" ref={strip}>
            {links.filter(([, , show]) => show).map(([slug, label]) => (
              <Link key={slug} to={`/${id}/${slug}`} aria-current={here === slug.split('/')[0] ? 'page' : undefined}>{label}</Link>
            ))}
          </div>
        </div>
      </nav>
      {children}
    </>
  );
}
