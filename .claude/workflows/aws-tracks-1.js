export const meta = {
  name: "aws-tracks-1",
  description: 'Build and check the remaining 24 units of the two AWS Architect tracks',
  phases: [{ title: 'Research' }, { title: 'Write' }, { title: 'Check' }, { title: 'Fix' }],
}
const UNITS = [{"track": "aws/solutions-architect-associate", "unit": "1a", "domain": 1, "slug": "iam-access", "title": "Identity and access", "scope": "Task 1.1 (secure access to AWS resources)", "n": 19, "firstId": 9, "lastId": 27, "card": 9, "cheat": 5, "anti": 5}, {"track": "aws/solutions-architect-associate", "unit": "1b", "domain": 1, "slug": "workload-security", "title": "Protecting workloads and networks", "scope": "Task 1.2 (secure workloads and applications)", "n": 18, "firstId": 28, "lastId": 45, "card": 15, "cheat": 8, "anti": 8}, {"track": "aws/solutions-architect-associate", "unit": "1c", "domain": 1, "slug": "data-protection", "title": "Protecting data", "scope": "Task 1.3 (data security controls)", "n": 18, "firstId": 46, "lastId": 63, "card": 21, "cheat": 11, "anti": 11}, {"track": "aws/solutions-architect-associate", "unit": "2a", "domain": 2, "slug": "decoupling", "title": "Decoupling and event-driven design", "scope": "Task 2.1, messaging, events, workflows, API and serverless parts only (queues, topics, event buses, Step Functions, API Gateway, Lambda)", "n": 16, "firstId": 64, "lastId": 79, "card": 27, "cheat": 14, "anti": 14}, {"track": "aws/solutions-architect-associate", "unit": "2b", "domain": 2, "slug": "high-availability", "title": "High availability and scaling", "scope": "Task 2.1, scaling, load balancing and containers parts, plus Task 2.2, high availability parts (Multi-AZ, health checks, failover, immutable infrastructure, quotas)", "n": 17, "firstId": 80, "lastId": 96, "card": 33, "cheat": 17, "anti": 17}, {"track": "aws/solutions-architect-associate", "unit": "2c", "domain": 2, "slug": "disaster-recovery", "title": "Disaster recovery and backup", "scope": "Task 2.2, disaster recovery and data durability parts (RPO and RTO, the four DR strategies, backups, cross-Region replication, Route 53 failover)", "n": 16, "firstId": 97, "lastId": 112, "card": 39, "cheat": 20, "anti": 20}, {"track": "aws/solutions-architect-associate", "unit": "3a", "domain": 3, "slug": "storage-compute", "title": "Storage and compute performance", "scope": "Tasks 3.1 and 3.2 (high-performing storage and elastic compute)", "n": 18, "firstId": 113, "lastId": 130, "card": 45, "cheat": 23, "anti": 23}, {"track": "aws/solutions-architect-associate", "unit": "3b", "domain": 3, "slug": "databases", "title": "Database performance and caching", "scope": "Task 3.3 (high-performing databases)", "n": 12, "firstId": 131, "lastId": 142, "card": 51, "cheat": 26, "anti": 26}, {"track": "aws/solutions-architect-associate", "unit": "3c", "domain": 3, "slug": "network-ingestion", "title": "Network performance and data ingestion", "scope": "Tasks 3.4 and 3.5 (high-performing networks, data ingestion and transformation)", "n": 16, "firstId": 143, "lastId": 158, "card": 57, "cheat": 29, "anti": 29}, {"track": "aws/solutions-architect-associate", "unit": "4a", "domain": 4, "slug": "storage-database-cost", "title": "Storage and database costs", "scope": "Tasks 4.1 and 4.3 (cost-optimized storage and databases)", "n": 18, "firstId": 159, "lastId": 176, "card": 63, "cheat": 32, "anti": 32}, {"track": "aws/solutions-architect-associate", "unit": "4b", "domain": 4, "slug": "compute-network-cost", "title": "Compute and network costs", "scope": "Tasks 4.2 and 4.4 (cost-optimized compute and networks)", "n": 19, "firstId": 177, "lastId": 195, "card": 69, "cheat": 35, "anti": 35}, {"track": "aws/solutions-architect-professional", "unit": "1a", "domain": 1, "slug": "cloud-native", "title": "Event-driven, serverless and container design", "scope": "Task 1.1", "n": 17, "firstId": 1, "lastId": 17, "card": 1, "cheat": 1, "anti": 1}, {"track": "aws/solutions-architect-professional", "unit": "1b", "domain": 1, "slug": "ai-integration", "title": "Integrating AI and ML", "scope": "Task 1.2", "n": 10, "firstId": 18, "lastId": 27, "card": 7, "cheat": 4, "anti": 4}, {"track": "aws/solutions-architect-professional", "unit": "1c", "domain": 1, "slug": "hybrid-networking", "title": "Hybrid and multi-VPC networking", "scope": "Tasks 1.3 and 1.4", "n": 17, "firstId": 28, "lastId": 44, "card": 13, "cheat": 7, "anti": 7}, {"track": "aws/solutions-architect-professional", "unit": "1d", "domain": 1, "slug": "data-architecture", "title": "Data, storage and databases", "scope": "Task 1.5", "n": 13, "firstId": 45, "lastId": 57, "card": 19, "cheat": 10, "anti": 10}, {"track": "aws/solutions-architect-professional", "unit": "2a", "domain": 2, "slug": "identity", "title": "Identity architecture", "scope": "Task 2.1", "n": 16, "firstId": 58, "lastId": 73, "card": 25, "cheat": 13, "anti": 13}, {"track": "aws/solutions-architect-professional", "unit": "2c", "domain": 2, "slug": "multi-account", "title": "Multi-account governance", "scope": "Task 2.3", "n": 16, "firstId": 85, "lastId": 100, "card": 37, "cheat": 19, "anti": 19}, {"track": "aws/solutions-architect-professional", "unit": "2d", "domain": 2, "slug": "compliance-ai-controls", "title": "Compliance and responsible AI", "scope": "Tasks 2.4 and 2.5", "n": 14, "firstId": 101, "lastId": 114, "card": 43, "cheat": 22, "anti": 22}, {"track": "aws/solutions-architect-professional", "unit": "3a", "domain": 3, "slug": "pricing-visibility", "title": "Pricing models and cost visibility", "scope": "Tasks 3.1 and 3.3", "n": 17, "firstId": 115, "lastId": 131, "card": 49, "cheat": 25, "anti": 25}, {"track": "aws/solutions-architect-professional", "unit": "3b", "domain": 3, "slug": "transfer-storage-cost", "title": "Transfer, storage and database costs", "scope": "Tasks 3.2 and 3.4", "n": 16, "firstId": 132, "lastId": 147, "card": 55, "cheat": 28, "anti": 28}, {"track": "aws/solutions-architect-professional", "unit": "4a", "domain": 4, "slug": "migration", "title": "Migration and modernization", "scope": "Task 4.1", "n": 13, "firstId": 148, "lastId": 160, "card": 61, "cheat": 31, "anti": 31}, {"track": "aws/solutions-architect-professional", "unit": "4b", "domain": 4, "slug": "recovery-resilience", "title": "Disaster recovery and resilience", "scope": "Tasks 4.2 and 4.3", "n": 20, "firstId": 161, "lastId": 180, "card": 67, "cheat": 34, "anti": 34}, {"track": "aws/solutions-architect-professional", "unit": "5a", "domain": 5, "slug": "iac-pipelines", "title": "Infrastructure as code and pipelines", "scope": "Tasks 5.1 and 5.2", "n": 22, "firstId": 181, "lastId": 202, "card": 73, "cheat": 37, "anti": 37}, {"track": "aws/solutions-architect-professional", "unit": "5b", "domain": 5, "slug": "observability-automation", "title": "Observability and automation", "scope": "Tasks 5.3 and 5.4", "n": 23, "firstId": 203, "lastId": 225, "card": 79, "cheat": 40, "anti": 40}]
const GUIDES = '/private/tmp/claude-501/-Users-vinipx-coding-certself/c105277e-a5d6-45db-b3b7-6b94d49d398d/scratchpad/guides'
const DOCS = 'Today is 2026-12-23 and AWS renamed and launched many things this year, so check, do not recall. AWS documentation pages are also served as markdown: replace .html with .md in the URL to read them cheaply. Cite the .html URL. Open only the pages you need.'
const base = u => `content/${u.track}/parts/${u.unit}`
const guide = u => u.track.endsWith('associate') ? `${GUIDES}/solutions-architect-associate-03` : `${GUIDES}/solutions-architect-professional-03`
const isPro = u => u.track.endsWith('professional')
const mix = u => { const b = Math.round(u.n * (isPro(u) ? 0.12 : 0.2)); const e = Math.round(u.n * (isPro(u) ? 0.63 : 0.5)); return `${b} basic, ${u.n - b - e} intermediate, ${e} exam` }
const files = u => `Parallel agents own the other parts of this track. Your bank files are only those in ${base(u)}/ (questions.ts, flashcards.ts, cheatsheet.ts, antipatterns.ts); the track-level bank files just combine the parts, so leave them and track.ts alone. Don't run typecheck, tests or a build: the coordinator does. In validate output, look only at your own ids and page.`
const scope = u => `Track ${u.track}, domain ${u.domain}, unit "${u.title}": ${u.scope}.`

const BLUEPRINT = { type: 'object', required: ['questions', 'notes', 'notConfirmed'], properties: {
  questions: { type: 'array', items: { type: 'object', required: ['level', 'decision', 'answer', 'deciding', 'traps', 'url'], properties: {
    level: { enum: ['basic', 'intermediate', 'exam'] }, decision: { type: 'string' }, answer: { type: 'string' }, deciding: { type: 'string' }, traps: { type: 'array', items: { type: 'string' } }, url: { type: 'string' }, chooseTwo: { type: 'boolean' } } } },
  notes: { type: 'string', description: 'Verified facts for the study writer, each with its URL' },
  notConfirmed: { type: 'array', items: { type: 'string' } } } }
const DONE = { type: 'object', required: ['summary', 'leastTrusted'], properties: { summary: { type: 'string' }, leastTrusted: { type: 'string' } } }
const CHECK = { type: 'object', required: ['questions', 'study'], properties: {
  questions: { type: 'array', description: 'One entry per question, every id', items: { type: 'object', required: ['id', 'verdict', 'detail', 'url'], properties: { id: { type: 'integer' }, verdict: { enum: ['correct', 'wrong', 'ambiguous', 'outdated', 'not-confirmed'] }, detail: { type: 'string', description: 'Empty when correct' }, url: { type: 'string' } } } },
  study: { type: 'array', description: 'Only claims that fail', items: { type: 'object', required: ['where', 'verdict', 'detail', 'url'], properties: { where: { type: 'string' }, verdict: { enum: ['wrong', 'outdated', 'not-confirmed'] }, detail: { type: 'string' }, url: { type: 'string' } } } } } }
const GIVE = { type: 'object', required: ['giveaways'], properties: { giveaways: { type: 'array', items: { type: 'object', required: ['id', 'pick', 'why'], properties: { id: { type: 'integer' }, pick: { type: 'string' }, why: { type: 'string' } } } } } }
const FIXED = { type: 'object', required: ['changed', 'recheck', 'dropped', 'disputed'], properties: { changed: { type: 'array', items: { type: 'integer' } }, recheck: { type: 'array', items: { type: 'integer' }, description: 'Ids whose key, options or deciding constraint changed because of a wrong, ambiguous, outdated or not-confirmed verdict' }, dropped: { type: 'array', items: { type: 'integer' } }, disputed: { type: 'array', items: { type: 'string' } } } }

const checkPrompt = (u, ids, study) => `${scope(u)} Check questions ${ids} (skip ids that don't exist). ${DOCS}
Follow your blind order: paper first, then --key. Return one verdict for every question id.${study ? `
After the questions, check the factual claims in content/${u.track}/study-guide/domain${u.domain}/${u.slug}.md and in ${base(u)}/flashcards.ts, cheatsheet.ts and antipatterns.ts. Return only claims that fail.` : ''}
Keep details short: what the source says and the smallest fix.`

async function runUnit(u) {
  const tag = `${isPro(u) ? 'SAP' : 'SAA'} ${u.unit}`
  const plan = await agent(`${scope(u)}
Research this unit and plan ${u.n} questions (${mix(u)}). The official guide is saved in ${guide(u)}: read the file for domain ${u.domain}, and the in-scope services file. The track and exam versions are already verified; skip that and don't audit the bank. Other researchers cover the other task statements, so stay in yours.
${DOCS}
Cover every skill or knowledge bullet of your task statements before giving any bullet a second question. ${u.n} different decisions, none repeated. Pick decisions an architect makes: which service, topology, policy type or setting, and why. Don't rest a question on an API parameter name, an exact policy name or a quota number unless the guide's own task calls for it. For each: the decision tested, the right answer, the one constraint that decides it, two or three traps (each a specific false belief), and the exact URL you opened that settles it. Mark about one in six chooseTwo.${isPro(u) ? ' This is the Professional exam: exam-level decisions weigh two sound designs across accounts, Regions or teams.' : ' This is the Associate exam: keep to what a solutions architect with a year of experience decides.'}
Put what else a study page needs in notes, compactly. Leave out anything you could not confirm.`,
    { label: `research ${tag}`, phase: 'Research', agentType: 'subject-researcher', schema: BLUEPRINT })
  if (!plan) throw new Error(`${tag}: no research`)
  const facts = JSON.stringify(plan)

  const study = await agent(`${scope(u)} ${files(u)}
Work from the notes below; open a page only if something is missing. Write:
- the study page content/${u.track}/study-guide/domain${u.domain}/${u.slug}.md (a stub exists; keep the front matter, replace TODO). 700 to 1,100 words, with one comparison table, a "How to recognize it" section and an "Official documentation" list
- 2 or 3 anti-patterns in antipatterns.ts, ids from ${u.anti}, taken from the most tempting traps
- 5 flashcards in flashcards.ts, ids from ${u.card} (no more than 6)
- 2 or 3 cheat sheet entries in cheatsheet.ts, ids from ${u.cheat}
Every item has domain: ${u.domain}. Look at ${isPro(u) ? 'content/aws/solutions-architect-associate/parts/base/' : `content/${u.track}/parts/base/`} for the house style.
Notes: ${facts}`,
    { label: `study ${tag}`, phase: 'Write', agentType: 'study-writer', schema: DONE })

  const paper = `.panel/paper-${isPro(u) ? 'sap' : 'saa'}-${u.unit}.md`
  const written = await agent(`${scope(u)} ${files(u)}
Write the ${u.n} questions planned below into ${base(u)}/questions.ts, ids ${u.firstId} to ${u.lastId}, domain: ${u.domain}. This replaces the "append to questions.ts" step. Work in sets of about 10 and re-read each set as a skeptic before the next. The research is done: open a page only when an option needs a fact that isn't there.
House style: ${isPro(u) ? 'content/aws/solutions-architect-associate' : `content/${u.track}`}/parts/base/questions.ts. Your unit's anti-patterns are in ${base(u)}/antipatterns.ts.
Exact requirements: single-answer questions have 4 options; "choose two" questions have 5 options and correct: [i, j]. Give wrongExplanations (one per wrong option, in option order) for every exam-level question. Count the right positions over your set: A, B, C and D within one of each other. Measure option lengths: the right option should be the longest in about one question in four, neither never nor often. Don't use the words of the right option in the question.
When done, run validate for the track, then: npm run -s paper -- ${u.track} --ids <your ids> > ${paper}
Plan: ${JSON.stringify(plan.questions)}`,
    { label: `questions ${tag}`, phase: 'Write', agentType: 'question-writer', schema: DONE })
  if (!written) throw new Error(`${tag}: no questions`)

  const ids = `${u.firstId}-${u.lastId}`
  const list = Array.from({ length: u.n }, (_, i) => u.firstId + i).join(',')
  const [check, give] = await parallel([
    () => agent(checkPrompt(u, list, true), { label: `check ${tag}`, phase: 'Check', agentType: 'fact-checker', schema: CHECK }),
    () => agent(`Here is a paper: /Users/vinipx/coding/certself/${paper}. Take it as described in your instructions. Return only the questions where the right answer is a giveaway you would bet money on without knowing the subject, with your pick and the exact words that gave it away. An empty list is a fine result.`, { label: `giveaways ${tag}`, phase: 'Check', agentType: 'learner-new', schema: GIVE }),
  ])
  if (!check) return { unit: tag, ids, unchecked: true, notConfirmed: plan.notConfirmed }
  const verdicts = {}; for (const q of check.questions) verdicts[q.verdict] = (verdicts[q.verdict] || 0) + 1
  const missing = list.split(',').map(Number).filter(i => !check.questions.some(q => q.id === i))
  const bad = check.questions.filter(q => q.verdict !== 'correct' || q.detail)
  const giveaways = give ? give.giveaways : []
  log(`${tag}: ${JSON.stringify(verdicts)}, ${check.study.length} study claims failed, ${giveaways.length} possible giveaways${missing.length ? `, no verdict for ${missing}` : ''}`)

  let fixed = null, second = null
  if (bad.length || check.study.length || giveaways.length) {
    fixed = await agent(`${scope(u)} ${files(u)}
Revise your unit's questions (ids ${ids}) and study material (${base(u)}/ and content/${u.track}/study-guide/domain${u.domain}/${u.slug}.md) after review. ${DOCS}
Settle each fact-check finding against its official page. If you disagree, change nothing and list it under disputed. For the giveaways, first look at the key: act only when the pick is right and the reason is a real flaw in the wording, and fix by making the options equal rather than by adding bulk. Drop a question that can't be made sound; never reuse its id. Keep the right positions balanced. Run validate for the track.
Fact-check of questions: ${JSON.stringify(bad)}
Fact-check of study text: ${JSON.stringify(check.study)}
Possible giveaways: ${JSON.stringify(giveaways)}`,
      { label: `fix ${tag}`, phase: 'Fix', agentType: 'question-writer', schema: FIXED })
    const again = [...new Set([...(fixed ? fixed.recheck : []), ...bad.filter(q => q.verdict !== 'correct').map(q => q.id), ...missing])].filter(i => !(fixed && fixed.dropped.includes(i)))
    if (again.length) second = await agent(checkPrompt(u, again.join(','), false), { label: `re-check ${tag}`, phase: 'Fix', agentType: 'fact-checker', schema: CHECK })
  }
  return { unit: tag, ids, verdicts, missing, findings: bad.filter(q => q.verdict !== 'correct'), studyFailed: check.study, giveaways: giveaways.length, fixed, stillFailing: second ? second.questions.filter(q => q.verdict !== 'correct') : [], rechecked: second ? second.questions.length : 0, leastTrusted: written.leastTrusted, notConfirmed: plan.notConfirmed, study: Boolean(study) }
}
return await parallel(UNITS.map(u => () => runUnit(u).catch(e => ({ unit: `${u.track} ${u.unit}`, error: String(e.message || e) }))))
