/** Turns content/ into routes. Each page loads only the bank it needs, so the site stays light as the catalog grows. */
import type { LoadContext, Plugin } from '@docusaurus/types';
import { labelsFor, planMock, quotas } from '../src/lib/shared';
import type { Catalog, CatalogEntry, Sample, TrackData } from '../src/lib/types';
import { contentDir, loadBanks, loadProvider, loadTopics, loadTrack, visibleTrackIds } from './content';

const loadAll = () => {
  const tracks = visibleTrackIds().map(id => ({ id, track: loadTrack(id), banks: loadBanks(id) }));
  const providers = [...new Set(tracks.map(t => t.id.split('/')[0]))].map(loadProvider);
  return { tracks, providers, topics: loadTopics() };
};

export default function catalogPlugin({ baseUrl }: LoadContext): Plugin<ReturnType<typeof loadAll>> {
  const page = (name: string) => `@site/src/routes/${name}.tsx`;
  return {
    name: 'certself-catalog',
    getPathsToWatch: () => [`${contentDir}/**/*.ts`],
    loadContent: async () => loadAll(),
    async contentLoaded({ content, actions: { addRoute, createData, setGlobalData } }) {
      const entries: CatalogEntry[] = content.tracks.map(({ id, track: t, banks }) => {
        const [provider] = id.split('/');
        const need = quotas(t.domains, t.assessment.questions);
        return {
          id, provider, providerName: content.providers.find(p => p.id === provider)!.name,
          kind: t.kind, name: t.name, shortName: t.shortName, version: t.version, summary: t.summary,
          topics: t.topics, technologies: t.technologies, accent: t.accent,
          minutes: t.assessment.minutes, passPercent: t.assessment.passPercent, examQuestions: t.assessment.questions, labels: labelsFor(t),
          domains: t.domains.map(d => ({
            id: d.id, name: d.name, weight: d.weight,
            available: banks.questions.filter(q => q.domain === d.id).length, need: need.get(d.id)!,
          })),
          counts: {
            questions: banks.questions.length, flashcards: banks.flashcards.length,
            cheatsheet: banks.cheatsheet.length, antiPatterns: banks.antiPatterns.length,
          },
          fullMock: planMock(t, banks.questions).size === t.assessment.questions,
        };
      });
      setGlobalData({ tracks: entries, providers: content.providers, topics: content.topics } satisfies Catalog);

      const json = (name: string, data: unknown) => createData(`${name.replaceAll('/', '--')}.json`, JSON.stringify(data));

      const samples: Sample[] = content.tracks.flatMap(({ id, banks }) => {
        const question = banks.questions.find(q => !q.scenario && !Array.isArray(q.correct));
        return question ? [{ id, question }] : [];
      });
      addRoute({ path: baseUrl, exact: true, component: page('Home'), modules: { samples: await json('samples', samples) } });
      addRoute({ path: `${baseUrl}certifications`, exact: true, component: page('Certifications') });
      addRoute({ path: `${baseUrl}progress`, exact: true, component: page('Progress') });
      for (const p of content.providers) {
        addRoute({ path: `${baseUrl}${p.id}`, exact: true, component: page('Provider'), modules: { provider: await json(`provider-${p.id}`, p) } });
      }

      for (const [i, { id, track, banks }] of content.tracks.entries()) {
        const entry = entries[i];
        const data = await json(`${id}/track`, { id, providerName: entry.providerName, track, counts: entry.counts } satisfies TrackData);
        const add = async (slug: string, component: string, bank?: unknown[]) => {
          if (bank && !bank.length) return;
          addRoute({
            path: `${baseUrl}${id}${slug && `/${slug}`}`, exact: true, component: page(component),
            modules: { data, ...(bank && { items: await json(`${id}/${slug === 'mock' ? 'quiz' : slug}`, bank) }) },
          });
        };
        await add('', 'TrackHome');
        await add('overview', 'Overview');
        await add('quiz', 'Quiz', banks.questions);
        await add('mock', 'Mock', banks.questions);
        await add('flashcards', 'Flashcards', banks.flashcards);
        await add('cheatsheet', 'Cheatsheet', banks.cheatsheet);
      }
    },
  };
}
