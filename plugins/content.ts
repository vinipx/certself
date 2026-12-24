/** Node side: finds and loads content/<provider>/<track>/. Used by the site config, the sidebars, the plugin and the scripts. */
import fs from 'node:fs';
import path from 'node:path';
import { createJiti } from 'jiti';
import type { AntiPattern, CheatsheetItem, Flashcard, Provider, Question, Topic, Track } from '../src/lib/types';

export const root = path.resolve(__dirname, '..');
export const contentDir = path.join(root, 'content');

const folders = (dir: string, marker: string) => fs.readdirSync(dir, { withFileTypes: true })
  .filter(d => d.isDirectory() && fs.existsSync(path.join(dir, d.name, marker)))
  .map(d => d.name)
  .sort();

/** Read fresh every time, so the dev server picks up edits. */
const load = <T,>(file: string): T => {
  const jiti = createJiti(__filename, { moduleCache: false, fsCache: false });
  return (jiti(path.join(contentDir, file)) as { default: T }).default;
};

export const loadTopics = () => load<Topic[]>('topics.ts');
export const providerIds = () => folders(contentDir, 'provider.ts');
export const loadProvider = (id: string) => ({ id, ...load<Provider>(`${id}/provider.ts`) });
export const trackIds = () => providerIds()
  .flatMap(p => folders(path.join(contentDir, p), 'track.ts').map(t => `${p}/${t}`));
export const loadTrack = (id: string) => load<Track>(`${id}/track.ts`);
export const loadBanks = (id: string) => ({
  questions: load<Question[]>(`${id}/questions.ts`),
  flashcards: load<Flashcard[]>(`${id}/flashcards.ts`),
  cheatsheet: load<CheatsheetItem[]>(`${id}/cheatsheet.ts`),
  antiPatterns: load<AntiPattern[]>(`${id}/antipatterns.ts`),
});

/** Drafts show up while you work on them and stay out of the published site. */
export const visibleTrackIds = () =>
  trackIds().filter(id => process.env.NODE_ENV !== 'production' || !loadTrack(id).draft);
