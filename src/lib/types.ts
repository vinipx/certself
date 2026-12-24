/** The content contract. Everything under content/<provider>/<track>/ must satisfy these types. */

export interface Ref { label: string; url: string }

/** content/<provider>/provider.ts */
export interface Provider {
  name: string;
  /** One sentence for the provider page. */
  summary: string;
  url: string;
}

/** content/topics.ts: how people browse the catalog. */
export interface Topic { id: string; name: string }

export interface Domain {
  /** Integer used by every content item to point at this domain. */
  id: number;
  name: string;
  /** Percent of the assessment. All weights must add up to 100. */
  weight: number;
  /** Shown on the domain card. */
  topics: string[];
  /** Study-guide pages in reading order, relative to study-guide/, no extension. The first is the domain landing page. */
  docs: string[];
}

export interface Level {
  id: string;
  label: string;
  /** What this level tests. Used by authors and by the overview page. */
  tests: string;
  /** true: questions at this level must have a scenario. false: they must not. */
  scenario: boolean;
}

export interface Scenario { title: string; domains: number[]; desc: string }
export interface PlanPhase { when: string; title: string; tasks: string }
export interface Resource { title: string; url: string; desc: string }

/** content/<provider>/<track>/track.ts */
export interface Track {
  /** 'certification' = preparing for someone else's exam. 'training' = your own curriculum and assessment. */
  kind: 'certification' | 'training';
  /** Full name of the certification or training. */
  name: string;
  /** Short name for the certification bar, e.g. "Claude Architect". */
  shortName: string;
  /** Exam code or edition. Pin it: exams are versioned. */
  version?: string;
  /** Date you last checked the facts here against the official source (YYYY-MM-DD). Shown on the overview page. */
  verifiedOn?: string;
  summary: string;
  /** Topic ids from content/topics.ts. The first is the main one. */
  topics: string[];
  /** Products and languages people search for, e.g. "S3", "Kubernetes". */
  technologies: string[];
  /** true: visible with "npm run dev", left out of the published site. */
  draft?: boolean;
  /** Six-digit hex color for the dot that marks this certification in lists. Muted, please. */
  accent: string;

  assessment: {
    questions: number;
    minutes: number;
    /** Percentage used for the pass line in quizzes and mocks. */
    passPercent: number;
    /** Headline pass mark, e.g. "720" or "80%". */
    passLabel: string;
    /** Fact tiles on the overview page. */
    facts: { label: string; value: string }[];
  };

  domains: Domain[];
  /** Easiest first. A timed mock fills up from the last one, so it should match the real assessment. */
  levels: Level[];

  /** Optional sections. Leave out and the page skips them. */
  scenarios?: { intro: string; items: Scenario[] };
  audience?: { intro: string; points: string[] };
  plan?: { title: string; phases: PlanPhase[] };
  resources: Resource[];
  /** Extra study-guide pages listed after the domains, relative to study-guide/. */
  extraDocs?: string[];

  /** Rename things to fit the subject. Defaults are in src/lib/shared.ts. */
  labels?: Partial<Labels>;
  disclaimer: string;
}

export interface Labels {
  domain: string;
  domains: string;
  mock: string;
  antiPatterns: string;
  overview: string;
}

export interface Question {
  id: number;
  domain: number;
  /** Must match a level id in track.ts. */
  level: string;
  /** Required or forbidden depending on the level. */
  scenario?: string;
  text: string;
  /** Two or more. */
  options: string[];
  /** 0-based index of the right option, or an array of indexes for "choose N" questions. */
  correct: number | number[];
  explanation: string;
  /** One entry per wrong option, in option order. */
  wrongExplanations?: string[];
  refs: Ref[];
}

export interface Flashcard { id: number; domain: number; front: string; back: string }

export interface CheatsheetItem {
  id: number; domain: number; tag: string; title: string; body: string; code?: string;
}

export interface AntiPattern {
  id: number; domain: number; title: string; why: string; correct: string; examTip: string;
}

/** What the build knows about every track. Small, because every page loads it. */
export interface CatalogEntry {
  /** "<provider>/<track>": the folder and the URL. */
  id: string;
  provider: string;
  providerName: string;
  kind: Track['kind'];
  name: string;
  shortName: string;
  version?: string;
  summary: string;
  topics: string[];
  technologies: string[];
  accent: string;
  minutes: number;
  passPercent: number;
  /** What readiness is worked out from, one row per domain. */
  domains: { id: number; name: string; weight: number; available: number; /** Answers that count as full evidence: what a real exam draws. */ need: number }[];
  examQuestions: number;
  labels: Labels;
  counts: { questions: number; flashcards: number; cheatsheet: number; antiPatterns: number };
  /** true when the bank can fill a full-length mock in every domain. */
  fullMock: boolean;
}

export interface Catalog {
  tracks: CatalogEntry[];
  providers: (Provider & { id: string })[];
  topics: Topic[];
}

/** Everything a track's own pages need. */
export interface TrackData { id: string; providerName: string; track: Track; counts: CatalogEntry['counts'] }

/** One question per track for the home page. */
export interface Sample { id: string; question: Question }
