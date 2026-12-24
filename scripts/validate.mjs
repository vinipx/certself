/** npm run validate [provider/track]. Errors fail the build. Warnings are the to-do list for the track. */
import fs from 'node:fs';
import path from 'node:path';
import { fail, root, use } from './lib.mjs';

const { quotas } = await use('src/lib/shared.ts');
const { trackIds, loadTrack, loadBanks, loadTopics } = await use('plugins/content.ts');
const all = trackIds();
const only = process.argv[2];
if (only === '--list') { console.log(all.join('\n')); process.exit(0); }
if (only && !all.includes(only)) fail(`No track called "${only}". Tracks:\n  ${all.join('\n  ')}`);
const topicIds = new Set(loadTopics().map(t => t.id));
/** URL segments that belong to the portal itself. */
const reserved = ['certifications', 'contributing', 'progress', 'img', 'assets'];
let failed = false;

for (const id of only ? [only] : all) {
  const errors = [];
  const warnings = [];
  const dir = `content/${id}`;
  const t = loadTrack(id);
  const { questions, flashcards, cheatsheet, antiPatterns } = loadBanks(id);

  // Track facts
  for (const part of id.split('/')) if (!/^[a-z0-9][a-z0-9-]*$/.test(part)) errors.push(`Folder "${part}" becomes a URL: use lowercase letters, digits and dashes`);
  if (reserved.includes(id.split('/')[0])) errors.push(`"${id.split('/')[0]}" is a portal page, so it can't be a provider folder`);
  if (!t.topics.length) errors.push('Needs at least one topic');
  for (const x of t.topics) if (!topicIds.has(x)) errors.push(`No topic "${x}" in content/topics.ts`);
  const dup = arr => arr.filter((x, i) => arr.indexOf(x) !== i);
  const sum = t.domains.reduce((n, d) => n + d.weight, 0);
  if (Math.abs(sum - 100) > 0.01) errors.push(`Domain weights add up to ${sum}, not 100`);
  if (dup(t.domains.map(d => d.id)).length) errors.push('Two domains share an id');
  if (dup(t.levels.map(l => l.id)).length) errors.push('Two levels share an id');
  if (!/^#[0-9a-f]{6}$/i.test(t.accent)) errors.push('accent must be a six-digit hex color');
  if (!(t.assessment.passPercent > 0 && t.assessment.passPercent <= 100)) errors.push('passPercent must be between 1 and 100');
  if (!t.verifiedOn) warnings.push('No verifiedOn date: check the facts against the official source, then add one');
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(t.verifiedOn)) errors.push('verifiedOn must look like 2026-01-31');
  else if (Date.now() - Date.parse(t.verifiedOn) > 180 * 864e5) warnings.push(`Facts last verified on ${t.verifiedOn}: re-check them against the official source`);

  // Study-guide pages
  for (const d of t.domains) if (!d.docs.length) errors.push(`Domain ${d.id} has no docs page`);
  const listed = ['intro', 'anti-patterns', ...t.domains.flatMap(d => d.docs), ...(t.extraDocs ?? [])];
  const docsDir = path.join(root, dir, 'study-guide');
  for (const p of listed) if (!['.md', '.mdx'].some(e => fs.existsSync(path.join(docsDir, p + e)))) errors.push(`Missing page study-guide/${p}.md`);
  for (const f of fs.readdirSync(docsDir, { recursive: true }).map(String).filter(f => /\.mdx?$/.test(f))) {
    const p = f.replaceAll(path.sep, '/').replace(/\.mdx?$/, '');
    if (!listed.includes(p)) warnings.push(`study-guide/${f} is not in the sidebar: list it in track.ts`);
  }

  // Content banks
  const domainIds = new Set(t.domains.map(d => d.id));
  const levels = new Map(t.levels.map(l => [l.id, l]));
  for (const [bank, items] of Object.entries({ questions, flashcards, cheatsheet, antiPatterns })) {
    for (const x of new Set(dup(items.map(i => i.id)))) errors.push(`${bank}: id ${x} is used twice`);
    for (const i of items) if (!domainIds.has(i.domain)) errors.push(`${bank} #${i.id}: no domain ${i.domain} in track.ts`);
  }
  for (const s of t.scenarios?.items ?? []) for (const d of s.domains) if (!domainIds.has(d)) errors.push(`Scenario "${s.title}": no domain ${d}`);

  const seen = new Map();
  for (const q of questions) {
    const e = m => errors.push(`questions #${q.id}: ${m}`);
    const level = levels.get(q.level);
    if (!level) e(`no level "${q.level}" in track.ts`);
    else if (level.scenario !== Boolean(q.scenario)) e(level.scenario ? `level "${q.level}" needs a scenario` : `level "${q.level}" must not have a scenario`);
    const right = Array.isArray(q.correct) ? q.correct : [q.correct];
    if (q.options.length < 2) e('needs at least two options');
    if (dup(q.options).length) e('two options are identical');
    if (Array.isArray(q.correct) && right.length < 2) e('a "choose N" question needs two or more correct options');
    if (dup(right).length || right.some(i => !Number.isInteger(i) || i < 0 || i >= q.options.length)) e('"correct" points outside the options (it is 0-based)');
    if (right.length >= q.options.length) e('every option is marked correct');
    if (q.wrongExplanations && q.wrongExplanations.length !== q.options.length - right.length) e('wrongExplanations needs one entry per wrong option');
    if (!q.refs.length) e('needs at least one ref');
    for (const r of q.refs) if (!/^https:\/\//.test(r.url)) e(`ref is not an https link: ${r.url}`);
    const key = q.text.toLowerCase().replace(/\W+/g, ' ').trim();
    if (seen.has(key) && !q.scenario) warnings.push(`questions #${q.id} repeats the text of #${seen.get(key)}`);
    seen.set(key, q.id);
  }

  // Is there enough for a full-length weighted run?
  for (const [d, need] of quotas(t.domains, t.assessment.questions)) {
    const have = questions.filter(q => q.domain === d).length;
    if (have < need) warnings.push(`Domain ${d}: ${have} questions, and a full mock draws ${need}`);
    const top = t.levels[t.levels.length - 1];
    const hard = questions.filter(q => q.domain === d && q.level === top.id).length;
    if (have >= need && hard < need) warnings.push(`Domain ${d}: ${hard} questions at "${top.label}", so a full mock of ${need} is filled up with easier ones`);
  }
  // Can someone score well by always guessing the same letter?
  const single = questions.filter(q => !Array.isArray(q.correct) && q.options.length === 4);
  if (single.length >= 40) {
    const share = [0, 1, 2, 3].map(i => Math.round((single.filter(q => q.correct === i).length / single.length) * 100));
    if (Math.max(...share) > 32 || Math.min(...share) < 18) warnings.push(`Right answers are uneven: A ${share[0]}%, B ${share[1]}%, C ${share[2]}%, D ${share[3]}%`);
  }
  // Leftover placeholders
  const files = fs.readdirSync(path.join(root, dir), { recursive: true }).map(String).filter(f => /\.(ts|mdx?)$/.test(f));
  for (const f of files) {
    const n = (fs.readFileSync(path.join(root, dir, f), 'utf8').match(/(^|['|]\s*|^\s*(?:[-#]+|\d\.)?\s*)TODO\b/gm) ?? []).length;
    if (n) warnings.push(`${f}: ${n} TODO left`);
  }

  console.log(`\n${id}${t.draft ? ' (draft)' : ''}: ${questions.length} questions, ${flashcards.length} flashcards, ${cheatsheet.length} cheat sheet entries, ${antiPatterns.length} anti-patterns`);
  errors.forEach(m => console.log(`  ERROR  ${m}`));
  warnings.forEach(m => console.log(`  warn   ${m}`));
  if (!errors.length && !warnings.length) console.log('  All checks passed');
  failed ||= errors.length > 0;
}
process.exit(failed ? 1 : 0);
