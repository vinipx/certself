/** Small display choices, remembered in the visitor's browser. */
import { useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();
const memory: Record<string, string> = {};

function usePreference<T extends string>(key: string, options: readonly T[]) {
  const read = () => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(key); } catch { /* Storage is blocked: the choice lasts for this visit. */ }
    return options.find(o => o === (memory[key] ?? saved)) ?? options[0];
  };
  const value = useSyncExternalStore(
    l => { listeners.add(l); return () => { listeners.delete(l); }; },
    read,
    () => options[0],
  );
  const set = (next: T) => {
    memory[key] = next;
    try { localStorage.setItem(key, next); } catch { /* same as above */ }
    listeners.forEach(l => l());
  };
  return [value, set] as const;
}

/** How progress is drawn. The star map comes first; the gauge is there for people who prefer one dial. */
export const useProgressView = () => usePreference('certself-view', ['map', 'gauge'] as const);
export const useMotion = () => usePreference('certself-motion', ['on', 'off'] as const);
