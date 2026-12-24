/** One sidebar per track, built from the domains in its track.ts. */
import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';
import { loadTrack, visibleTrackIds } from './plugins/content';
import { labelsFor } from './src/lib/shared';

export default Object.fromEntries(visibleTrackIds().map(id => {
  const track = loadTrack(id);
  const doc = (p: string) => `${id}/study-guide/${p}`;
  return [id, [
    doc('intro'),
    ...track.domains.map(d => ({
      type: 'category' as const,
      label: `${labelsFor(track).domain} ${d.id}: ${d.name}`,
      key: `${id}-${d.id}`,
      items: d.docs.map(doc),
    })),
    doc('anti-patterns'),
    ...(track.extraDocs ?? []).map(doc),
  ]];
})) satisfies SidebarsConfig;
