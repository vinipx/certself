import React, { useState } from 'react';
import DomainFilter from './DomainFilter';
import { EmptyBank, Rich } from './QuestionParts';
import { useTrack } from '../lib/track';
import type { CheatsheetItem } from '../lib/types';

export default function CheatsheetView({ items: cheatsheet }: { items: CheatsheetItem[] }) {
  const { labels, domainClass } = useTrack();
  const [filter, setFilter] = useState<number | null>(null);

  const items = filter ? cheatsheet.filter(i => i.domain === filter) : cheatsheet;

  return (
    <div className="narrow">
      <DomainFilter value={filter} onChange={setFilter} />
      {items.length === 0 && <EmptyBank what="entries" />}

      {items.map(item => (
        <div key={item.id} className="cheatsheet-item">
          <div className="cheatsheet-meta">
            <span className={`domain-badge ${domainClass(item.domain)}`}>{labels.domain} {item.domain}</span>
            <span className="pill">
              {item.tag}
            </span>
          </div>
          <div className="cheatsheet-title">{item.title}</div>
          <div className="cheatsheet-body"><Rich text={item.body} /></div>
          {item.code && (
            <pre>
              <code>{item.code}</code>
            </pre>
          )}
        </div>
      ))}
    </div>
  );
}
