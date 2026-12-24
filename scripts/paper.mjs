/** npm run paper -- <provider/track> [filters]. Prints questions without their answers, so someone can try them blind. */
import { parseArgs } from 'node:util';
import { fail, use } from './lib.mjs';

const usage = `Usage: npm run paper -- <provider/track> [filters] [--key]
  --domain N      only this domain
  --level id      only this level
  --ids 3,8,12    only these questions
  --last N        the N newest questions
  --count N       N questions spread evenly over what is left
  --key           print the answers instead of the questions`;

const { values, positionals: [id] } = parseArgs({
  allowPositionals: true,
  options: {
    domain: { type: 'string' }, level: { type: 'string' }, ids: { type: 'string' }, last: { type: 'string' },
    count: { type: 'string' }, key: { type: 'boolean' }, help: { type: 'boolean' },
  },
});
if (values.help) { console.log(usage); process.exit(0); }
const { trackIds, loadTrack, loadBanks } = await use('plugins/content.ts');
const { correctSet, isMulti, labelsFor, letter } = await use('src/lib/shared.ts');
if (!trackIds().includes(id)) fail(`${id ? `No track called "${id}".` : 'Name a track.'}\n${usage}`);
const number = name => {
  const n = Number(values[name]);
  if (!Number.isInteger(n) || n < 1) fail(`--${name} needs a whole number, 1 or more.`);
  return n;
};

const track = loadTrack(id);
let list = loadBanks(id).questions;
if (values.ids) {
  const ids = values.ids.split(',').map(Number);
  const missing = ids.filter(i => !list.some(q => q.id === i));
  if (missing.length) fail(`No question with id ${missing.join(', ')}.`);
  list = list.filter(q => ids.includes(q.id));
}
if (values.domain) { const d = number('domain'); list = list.filter(q => q.domain === d); }
if (values.level) list = list.filter(q => q.level === values.level);
if (values.last) list = [...list].sort((a, b) => a.id - b.id).slice(-number('last'));
if (values.count) {
  const n = Math.min(number('count'), list.length);
  list = Array.from({ length: n }, (_, i) => list[Math.floor((i * list.length) / n)]);
}
if (!list.length) fail('No questions match.');

const { domain } = labelsFor(track);
console.log(`# ${track.name}: ${values.key ? 'answer key' : 'practice paper'}\n`);
for (const q of list) {
  const answers = correctSet(q);
  if (values.key) {
    console.log(`${q.id}. ${answers.map(letter).join(', ')} (${domain} ${q.domain}, ${q.level})\n   ${q.explanation}\n   ${q.refs.map(r => r.url).join('\n   ')}\n`);
    continue;
  }
  console.log(`## Question ${q.id}\n`);
  if (q.scenario) console.log(`${q.scenario}\n`);
  console.log(`${q.text}${isMulti(q) ? ` (Choose ${answers.length}.)` : ''}\n`);
  q.options.forEach((o, i) => console.log(`${letter(i)}. ${o}`));
  console.log('');
}
