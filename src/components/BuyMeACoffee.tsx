import React from 'react';
import { site } from '../lib/site';

/** The same coffee cup as on claudecertprep.com, for the navbar and the phone menu. */
export default function BuyMeACoffee({ mobile }: { mobile?: boolean }) {
  const link = (
    <a className={mobile ? 'menu__link coffee' : 'navbar__item coffee'} href={site.supportUrl} target="_blank" rel="noopener noreferrer">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <g className="coffee__steam"><path d="M6 2v2" /><path d="M10 2v2" /><path d="M14 2v2" /></g>
      </svg>
      <span>Buy me a Coffee</span>
    </a>
  );
  return mobile ? <li className="menu__list-item">{link}</li> : link;
}
