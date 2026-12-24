import React from 'react';

/** A thin progress bar. `pass` adds a mark for the pass line. */
export default function Bar({ value, pass }: { value: number; pass?: number }) {
  return (
    <div className="bar" aria-hidden="true">
      <div className="bar__fill" style={{ width: `${value}%` }} />
      {pass !== undefined && <div className="bar__pass" style={{ left: `${pass}%` }} />}
    </div>
  );
}
