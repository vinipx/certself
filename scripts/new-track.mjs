/** npm run new-track -- <provider>/<track> "<Full name>" [--provider-name "AWS"] [--kind training] [--accent "#4f959c"] [--short "Name"] */
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fail, root } from './lib.mjs';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { kind: { type: 'string', default: 'certification' }, accent: { type: 'string', default: '#5b6fb5' }, short: { type: 'string' }, 'provider-name': { type: 'string' } },
});
const [id, name] = positionals;
if (!id || !name) fail('Usage: npm run new-track -- <provider>/<track> "<Full name>" [--provider-name "AWS"] [--kind training] [--accent "#4f959c"] [--short "Name"]');
if (!/^[a-z0-9][a-z0-9-]*\/[a-z0-9][a-z0-9-]*$/.test(id)) fail('The first argument becomes the URL, such as aws/developer-associate: use lowercase letters, digits and dashes.');
const [provider] = id.split('/');
const providerFile = path.join(root, 'content', provider, 'provider.ts');
const newProvider = !fs.existsSync(providerFile);
if (newProvider && !values['provider-name']) fail(`"${provider}" is a new provider: add --provider-name "<Display name>".`);
if (!['certification', 'training'].includes(values.kind)) fail('--kind is "certification" or "training".');
if (!/^#[0-9a-f]{6}$/i.test(values.accent)) fail('--accent needs a six-digit hex color, such as "#2f7f86".');
const dest = path.join(root, 'content', id);
if (fs.existsSync(dest)) fail(`content/${id} already exists.`);

const dark = `#${[1, 3, 5].map(i => Math.round(parseInt(values.accent.slice(i, i + 2), 16) * 0.78).toString(16).padStart(2, '0')).join('')}`;
const short = values.short ?? name;
fs.cpSync(path.join(root, 'templates/track'), dest, { recursive: true });

const edit = (file, pairs) => {
  const f = path.join(dest, file);
  fs.writeFileSync(f, pairs.reduce((s, [a, b]) => s.replaceAll(a, () => b), fs.readFileSync(f, 'utf8')));
};
const js = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
edit('track.ts', [
  ['__NAME__', js(name)], ['__SHORT__', js(short)], ['__DATE__', new Date().toISOString().slice(0, 10)],
  ['#5b6fb5', values.accent], ['#465897', dark],
  ...(values.kind === 'training' ? [
    ["kind: 'certification'", "kind: 'training'"],
    ["disclaimer: 'Community study resource. Not affiliated with or endorsed by the certification provider.'", "disclaimer: 'Independent training material.'"],
    ['First domain', 'First module'], ['Second domain', 'Second module'],
    ['official guide', 'reference'], ["label: 'Exam ready'", "label: 'On the job'"], ['Any number of domains', 'Any number of modules'],
  ] : []),
]);
edit('study-guide/intro.md', [['__PATH__', id], ['__NAME__', name], ...(values.kind === 'training' ? [['domains', 'modules'], ['domain', 'module']] : [])]);

if (newProvider) {
  fs.writeFileSync(providerFile, `import type { Provider } from '@site/src/lib/types';

const provider: Provider = {
  name: '${js(values['provider-name'])}',
  summary: 'TODO: one sentence for the provider page.',
  url: 'https://example.com',
};

export default provider;
`);
}

console.log(`Created content/${id}

Next:
  1. Fill in content/${id}/track.ts
  2. npm run validate ${id}      lists every TODO and gap
  3. npm run dev           preview while you add content
  4. Remove "draft: true" from track.ts when it is ready to publish`);
