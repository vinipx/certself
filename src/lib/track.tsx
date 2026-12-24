/** Which certification a page is about. Components read it with useTrack(); nothing in src/ names a subject. */
import React, { createContext, useContext, useMemo, type ReactNode } from 'react';
import { labelsFor } from './shared';
import type { TrackData } from './types';

function describe(data: TrackData) {
  const { track, id } = data;
  const domainIndex = new Map(track.domains.map((d, i) => [d.id, i]));
  const levelIndex = new Map(track.levels.map((l, i) => [l.id, i]));
  return {
    ...data,
    labels: labelsFor(track),
    /** Link to a page of this track, e.g. to('quiz'). */
    to: (page = '') => `/${id}${page && `/${page}`}`,
    domainById: (d: number) => track.domains[domainIndex.get(d)!],
    levelById: (l: string) => track.levels[levelIndex.get(l)!],
    /** Badge palettes repeat after 8 domains and 5 levels. */
    domainClass: (d: number) => `badge-d${((domainIndex.get(d) ?? 0) % 8) + 1}`,
    levelClass: (l: string) => `level-${((levelIndex.get(l) ?? 0) % 5) + 1}`,
  };
}

const Context = createContext<ReturnType<typeof describe> | null>(null);

export function TrackProvider({ data, children }: { data: TrackData; children: ReactNode }) {
  const value = useMemo(() => describe(data), [data]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useTrack() {
  const value = useContext(Context);
  if (!value) throw new Error('useTrack() needs a TrackProvider above it');
  return value;
}
