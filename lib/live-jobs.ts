import type {
  LiveJobDetail,
  LiveJobListing,
  LiveJobsResponse,
  RoleCategory,
  WorkMode,
} from '@/data/internships';

interface BoardConfig {
  token: string;
  company: string;
  brandKey: string;
  domain: string;
  boardUrl: string;
}

const GREENHOUSE_BOARDS: BoardConfig[] = [
  {
    token: 'stripe',
    company: 'Stripe',
    brandKey: 'stripe',
    domain: 'stripe.com',
    boardUrl: 'https://stripe.com/jobs/university',
  },
  {
    token: 'databricks',
    company: 'Databricks',
    brandKey: 'databricks',
    domain: 'databricks.com',
    boardUrl: 'https://www.databricks.com/company/careers/university-recruiting',
  },
  {
    token: 'figma',
    company: 'Figma',
    brandKey: 'figma',
    domain: 'figma.com',
    boardUrl: 'https://www.figma.com/careers/',
  },
  {
    token: 'cloudflare',
    company: 'Cloudflare',
    brandKey: 'cloudflare',
    domain: 'cloudflare.com',
    boardUrl: 'https://www.cloudflare.com/careers/',
  },
  {
    token: 'coinbase',
    company: 'Coinbase',
    brandKey: 'coinbase',
    domain: 'coinbase.com',
    boardUrl: 'https://www.coinbase.com/careers',
  },
  {
    token: 'robinhood',
    company: 'Robinhood',
    brandKey: 'robinhood',
    domain: 'robinhood.com',
    boardUrl: 'https://careers.robinhood.com/',
  },
  {
    token: 'scaleai',
    company: 'Scale AI',
    brandKey: 'scaleai',
    domain: 'scale.com',
    boardUrl: 'https://scale.com/careers',
  },
  {
    token: 'duolingo',
    company: 'Duolingo',
    brandKey: 'duolingo',
    domain: 'duolingo.com',
    boardUrl: 'https://careers.duolingo.com/',
  },
  {
    token: 'datadog',
    company: 'Datadog',
    brandKey: 'datadog',
    domain: 'datadoghq.com',
    boardUrl: 'https://careers.datadoghq.com/',
  },
  {
    token: 'brex',
    company: 'Brex',
    brandKey: 'brex',
    domain: 'brex.com',
    boardUrl: 'https://www.brex.com/careers',
  },
  {
    token: 'pinterest',
    company: 'Pinterest',
    brandKey: 'pinterest',
    domain: 'pinterest.com',
    boardUrl: 'https://www.pinterestcareers.com/',
  },
  {
    token: 'affirm',
    company: 'Affirm',
    brandKey: 'affirm',
    domain: 'affirm.com',
    boardUrl: 'https://www.affirm.com/careers',
  },
  {
    token: 'lyft',
    company: 'Lyft',
    brandKey: 'lyft',
    domain: 'lyft.com',
    boardUrl: 'https://www.lyft.com/careers',
  },
  {
    token: 'imc',
    company: 'IMC Trading',
    brandKey: 'imc',
    domain: 'imc.com',
    boardUrl: 'https://www.imc.com/us/careers',
  },
  {
    token: 'jumptrading',
    company: 'Jump Trading',
    brandKey: 'jumptrading',
    domain: 'jumptrading.com',
    boardUrl: 'https://www.jumptrading.com/careers/',
  },
  {
    token: 'mongodb',
    company: 'MongoDB',
    brandKey: 'mongodb',
    domain: 'mongodb.com',
    boardUrl: 'https://www.mongodb.com/careers',
  },
  {
    token: 'airbnb',
    company: 'Airbnb',
    brandKey: 'airbnb',
    domain: 'airbnb.com',
    boardUrl: 'https://careers.airbnb.com/',
  },
  {
    token: 'roblox',
    company: 'Roblox',
    brandKey: 'roblox',
    domain: 'roblox.com',
    boardUrl: 'https://careers.roblox.com/',
  },
  {
    token: 'samsara',
    company: 'Samsara',
    brandKey: 'samsara',
    domain: 'samsara.com',
    boardUrl: 'https://www.samsara.com/company/careers',
  },
  {
    token: 'verkada',
    company: 'Verkada',
    brandKey: 'verkada',
    domain: 'verkada.com',
    boardUrl: 'https://www.verkada.com/careers/',
  },
  {
    token: 'waymo',
    company: 'Waymo',
    brandKey: 'waymo',
    domain: 'waymo.com',
    boardUrl: 'https://waymo.com/careers/',
  },
  {
    token: 'spacex',
    company: 'SpaceX',
    brandKey: 'spacex',
    domain: 'spacex.com',
    boardUrl: 'https://www.spacex.com/careers',
  },
  {
    token: 'block',
    company: 'Block',
    brandKey: 'block',
    domain: 'block.xyz',
    boardUrl: 'https://block.xyz/careers',
  },
  {
    token: 'lucidmotors',
    company: 'Lucid Motors',
    brandKey: 'lucidmotors',
    domain: 'lucidmotors.com',
    boardUrl: 'https://lucidmotors.com/careers',
  },
  {
    token: 'riotgames',
    company: 'Riot Games',
    brandKey: 'riotgames',
    domain: 'riotgames.com',
    boardUrl: 'https://www.riotgames.com/en/work-with-us',
  },
  {
    token: 'mercury',
    company: 'Mercury',
    brandKey: 'mercury',
    domain: 'mercury.com',
    boardUrl: 'https://mercury.com/jobs',
  },
];

const ASHBY_BOARDS: BoardConfig[] = [
  {
    token: 'notion',
    company: 'Notion',
    brandKey: 'notion',
    domain: 'notion.so',
    boardUrl: 'https://www.notion.so/careers',
  },
  {
    token: 'ramp',
    company: 'Ramp',
    brandKey: 'ramp',
    domain: 'ramp.com',
    boardUrl: 'https://ramp.com/careers',
  },
  {
    token: 'perplexity',
    company: 'Perplexity',
    brandKey: 'perplexity',
    domain: 'perplexity.ai',
    boardUrl: 'https://www.perplexity.ai/hub/careers',
  },
  {
    token: 'snowflake',
    company: 'Snowflake',
    brandKey: 'snowflake',
    domain: 'snowflake.com',
    boardUrl: 'https://careers.snowflake.com/',
  },
  {
    token: 'replit',
    company: 'Replit',
    brandKey: 'replit',
    domain: 'replit.com',
    boardUrl: 'https://replit.com/careers',
  },
  {
    token: 'modal',
    company: 'Modal',
    brandKey: 'modal',
    domain: 'modal.com',
    boardUrl: 'https://modal.com/careers',
  },
  {
    token: 'benchling',
    company: 'Benchling',
    brandKey: 'benchling',
    domain: 'benchling.com',
    boardUrl: 'https://www.benchling.com/careers',
  },
];

const LEVER_BOARDS: BoardConfig[] = [
  {
    token: 'palantir',
    company: 'Palantir',
    brandKey: 'palantir',
    domain: 'palantir.com',
    boardUrl: 'https://www.palantir.com/careers/',
  },
  {
    token: 'zoox',
    company: 'Zoox',
    brandKey: 'zoox',
    domain: 'zoox.com',
    boardUrl: 'https://zoox.com/careers/',
  },
];

const INTERN_TITLE_REGEX =
  /\b(intern|interns|internship|internships|co-op|coop)\b/i;

const NON_TECH_TITLE_REGEX =
  /\b(legal|counsel|paralegal|accounting|accountant|tax|audit|payroll|finance|financial analyst|fp&a|recruiting|recruiter|people team|hr|human resources|sales|sdr|bdr|account executive|marketing|brand|communications|pr|policy|compliance|operations|strategy & operations|business operations|customer support|content enablement|social media|executive assistant|workplace|facilities|capital markets|treasury)\b/i;

const TECH_ROLE_REGEX =
  /\b(software|engineer|engineering|developer|swe|frontend|front-end|backend|back-end|full[- ]?stack|ios|android|mobile|systems|infra|infrastructure|cloud|security|cybersecurity|devops|sre|platform|ai|ml|machine learning|deep learning|genai|llm|nlp|computer vision|applied scientist|research scientist|research engineer|data scientist|data science|data engineer|analytics engineer|data analyst|quant|quantitative|trading|product design|ux|ui|product manager|technical program|it engineer|solutions architect|robotics|embedded|firmware|hardware)\b/i;

function isTechInternship(title: string, department: string): boolean {
  if (!title || NON_TECH_TITLE_REGEX.test(title)) return false;
  return TECH_ROLE_REGEX.test(`${title} ${department}`);
}

function safeHttpUrl(raw: unknown, fallback: string): string {
  if (typeof raw !== 'string' || !raw.trim()) return fallback;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // Fallback to safe board URL
  }
  return fallback;
}

function classifyTechCategory(
  title: string,
  department: string
): Exclude<RoleCategory, 'All'> {
  const hay = `${title} ${department}`.toLowerCase();

  if (
    /\b(quant|quantitative|trading|trader|algorithmic trading)\b/i.test(hay)
  ) {
    return 'Quantitative Tech';
  }
  if (
    /\b(ai|ml|machine learning|deep learning|genai|llm|applied scientist|research scientist|research engineer|nlp|computer vision)\b/i.test(
      hay
    )
  ) {
    return 'AI & Machine Learning';
  }
  if (
    /\b(data scientist|data science|data analyst|analytics|data engineer|business intelligence)\b/i.test(
      hay
    )
  ) {
    return 'Data & Analytics';
  }
  if (
    /\b(product design|ux|ui|designer|product manager|product management|pm intern|creative technology)\b/i.test(
      hay
    )
  ) {
    return 'Product & Design';
  }
  return 'Software Engineering';
}

function inferWorkMode(
  title: string,
  location: string,
  workplaceType?: string | null,
  isRemote?: boolean
): WorkMode {
  const hay = `${title} ${location} ${workplaceType || ''}`.toLowerCase();
  if (hay.includes('hybrid')) return 'Hybrid';
  if (isRemote || hay.includes('remote')) return 'Remote';
  return 'On-site';
}

function extractCompensationFromText(text: string): string | null {
  if (!text) return null;

  const hourlyRange = text.match(
    /\$\s?(\d{2,3}(?:\.\d{1,2})?)\s*(?:-|–|to)\s*\$\s?(\d{2,3}(?:\.\d{1,2})?)\s*(?:\/|\s*per\s*)?(?:hr|hour)\b/i
  );
  if (hourlyRange) {
    return `$${hourlyRange[1]}–$${hourlyRange[2]}/hr`;
  }

  const singleHourly = text.match(
    /\$\s?(\d{2,3}(?:\.\d{1,2})?)\s*(?:\/|\s*per\s*)(?:hr|hour)\b/i
  );
  if (singleHourly) {
    return `$${singleHourly[1]}/hr`;
  }

  const monthlyRange = text.match(
    /\$\s?(\d{1,2},?\d{3})\s*(?:-|–|to)\s*\$\s?(\d{1,2},?\d{3})\s*(?:\/|\s*per\s*)(?:mo|month)\b/i
  );
  if (monthlyRange) {
    return `$${monthlyRange[1]}–$${monthlyRange[2]}/mo`;
  }

  const singleMonthly = text.match(
    /\$\s?(\d{1,2},?\d{3})\s*(?:\/|\s*per\s*)(?:mo|month)\b/i
  );
  if (singleMonthly) {
    return `$${singleMonthly[1]}/mo`;
  }

  return null;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return Number.isFinite(n) ? String.fromCharCode(n) : '';
    });
}

function parseRichHtmlToTextBlocks(rawHtml: string): {
  paragraphs: string[];
  bullets: string[];
} {
  if (!rawHtml) return { paragraphs: [], bullets: [] };

  const decoded = decodeHtmlEntities(decodeHtmlEntities(rawHtml));

  const bullets: string[] = [];
  const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
  let liMatch: RegExpExecArray | null;
  while ((liMatch = liRegex.exec(decoded)) !== null) {
    const clean = decodeHtmlEntities(liMatch[1].replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
    if (clean.length > 10 && bullets.length < 18) {
      bullets.push(clean);
    }
  }

  const withoutLists = decoded.replace(
    /<ul[\s\S]*?<\/ul>|<ol[\s\S]*?<\/ol>/gi,
    '\n'
  );
  const textWithBreaks = withoutLists
    .replace(/<\/(p|div|h1|h2|h3|h4|h5|h6|br)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');

  const paragraphs = decodeHtmlEntities(textWithBreaks)
    .split(/\n+/)
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line.length > 24)
    .slice(0, 14);

  return { paragraphs, bullets };
}

function parsePlainDescription(plain: string): {
  paragraphs: string[];
  bullets: string[];
} {
  if (!plain) return { paragraphs: [], bullets: [] };
  const lines = plain
    .split(/\r?\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const bullets: string[] = [];
  const paragraphs: string[] = [];

  for (const line of lines) {
    if (/^[•\-*]\s+/.test(line)) {
      const cleaned = line.replace(/^[•\-*]\s+/, '').trim();
      if (cleaned.length > 10 && bullets.length < 18) {
        bullets.push(cleaned);
      }
    } else if (line.length > 24 && paragraphs.length < 14) {
      paragraphs.push(line);
    }
  }

  return { paragraphs, bullets };
}

interface GreenhouseJobRaw {
  id: number;
  title?: string;
  location?: { name?: string };
  absolute_url?: string;
  updated_at?: string;
  departments?: Array<{ name?: string }>;
  content?: string;
}

interface AshbyJobRaw {
  id: string;
  title?: string;
  location?: string;
  employmentType?: string;
  isRemote?: boolean;
  workplaceType?: string;
  department?: string;
  team?: string;
  jobUrl?: string;
  applyUrl?: string;
  publishedAt?: string;
  descriptionPlain?: string;
  compensation?: {
    compensationTierSummary?: string | null;
    scrapeableCompensationSalarySummary?: string | null;
  };
}

interface LeverJobRaw {
  id: string;
  text?: string;
  categories?: {
    commitment?: string;
    department?: string;
    location?: string;
    team?: string;
  };
  workplaceType?: string;
  createdAt?: number;
  hostedUrl?: string;
  applyUrl?: string;
  descriptionPlain?: string;
  lists?: Array<{ text?: string; content?: string }>;
}

async function fetchWithTimeout(url: string, timeoutMs = 6000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'InternSignal/1.0' },
      cache: 'no-store',
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchGreenhouseBoard(
  board: BoardConfig
): Promise<LiveJobListing[]> {
  const url = `https://boards-api.greenhouse.io/v1/boards/${board.token}/jobs`;
  const res = await fetchWithTimeout(url);
  if (!res.ok) return [];
  const data = (await res.json()) as { jobs?: GreenhouseJobRaw[] };
  const jobs = Array.isArray(data.jobs) ? data.jobs : [];

  return jobs
    .filter((job) => {
      if (typeof job.title !== 'string') return false;
      if (!INTERN_TITLE_REGEX.test(job.title)) return false;
      const dept = job.departments?.[0]?.name || '';
      return isTechInternship(job.title, dept);
    })
    .map((job) => {
      const title = (job.title || '').trim();
      const dept = (job.departments?.[0]?.name || 'Engineering')
        .replace(/^\d+\s+/, '')
        .trim();
      const loc = (job.location?.name || 'Multiple Locations').trim();
      return {
        id: `gh-${board.token}-${job.id}`,
        source: 'Greenhouse',
        company: board.company,
        brandKey: board.brandKey,
        companyDomain: board.domain,
        role: title,
        department: dept,
        category: classifyTechCategory(title, dept),
        location: loc,
        workMode: inferWorkMode(title, loc),
        compensation: null,
        publishedAt: job.updated_at || null,
        applyUrl: safeHttpUrl(job.absolute_url, board.boardUrl),
        boardUrl: board.boardUrl,
      };
    });
}

async function fetchAshbyBoard(board: BoardConfig): Promise<LiveJobListing[]> {
  const url = `https://api.ashbyhq.com/posting-api/job-board/${board.token}?includeCompensation=true`;
  const res = await fetchWithTimeout(url);
  if (!res.ok) return [];
  const data = (await res.json()) as { jobs?: AshbyJobRaw[] };
  const jobs = Array.isArray(data.jobs) ? data.jobs : [];

  return jobs
    .filter((job) => {
      if (typeof job.title !== 'string') return false;
      const isIntern =
        INTERN_TITLE_REGEX.test(job.title) || job.employmentType === 'Intern';
      if (!isIntern) return false;
      const dept = job.department || job.team || '';
      return isTechInternship(job.title, dept);
    })
    .map((job) => {
      const title = (job.title || '').trim();
      const dept = (job.department || job.team || 'Engineering').trim();
      const loc = (job.location || 'Remote / Office').trim();
      const compSummary =
        job.compensation?.compensationTierSummary ||
        job.compensation?.scrapeableCompensationSalarySummary ||
        extractCompensationFromText(job.descriptionPlain || '');

      return {
        id: `ashby-${board.token}-${job.id}`,
        source: 'Ashby',
        company: board.company,
        brandKey: board.brandKey,
        companyDomain: board.domain,
        role: title,
        department: dept,
        category: classifyTechCategory(title, dept),
        location: loc,
        workMode: inferWorkMode(title, loc, job.workplaceType, job.isRemote),
        compensation: compSummary ? compSummary.trim() : null,
        publishedAt: job.publishedAt || null,
        applyUrl: safeHttpUrl(job.jobUrl || job.applyUrl, board.boardUrl),
        boardUrl: board.boardUrl,
      };
    });
}

async function fetchLeverBoard(board: BoardConfig): Promise<LiveJobListing[]> {
  const url = `https://api.lever.co/v0/postings/${board.token}?mode=json`;
  const res = await fetchWithTimeout(url);
  if (!res.ok) return [];
  const data = (await res.json()) as LeverJobRaw[];
  const jobs = Array.isArray(data) ? data : [];

  return jobs
    .filter((job) => {
      if (typeof job.text !== 'string') return false;
      const isIntern =
        INTERN_TITLE_REGEX.test(job.text) ||
        /\b(intern|internship|co-op)\b/i.test(job.categories?.commitment || '');
      if (!isIntern) return false;
      const dept = job.categories?.department || job.categories?.team || '';
      return isTechInternship(job.text, dept);
    })
    .map((job) => {
      const title = (job.text || '').trim();
      const dept = (
        job.categories?.department ||
        job.categories?.team ||
        'Engineering'
      ).trim();
      const loc = (job.categories?.location || 'Multiple Locations').trim();
      const publishedAt =
        typeof job.createdAt === 'number' && Number.isFinite(job.createdAt)
          ? new Date(job.createdAt).toISOString()
          : null;

      return {
        id: `lever-${board.token}-${job.id}`,
        source: 'Lever',
        company: board.company,
        brandKey: board.brandKey,
        companyDomain: board.domain,
        role: title,
        department: dept,
        category: classifyTechCategory(title, dept),
        location: loc,
        workMode: inferWorkMode(title, loc, job.workplaceType),
        compensation: extractCompensationFromText(job.descriptionPlain || ''),
        publishedAt,
        applyUrl: safeHttpUrl(job.hostedUrl || job.applyUrl, board.boardUrl),
        boardUrl: board.boardUrl,
      };
    });
}

const SYNC_COOLDOWN_MS = 15 * 60 * 1000; // 15 minutes API sync rate limit
const FETCH_WINDOW_MS = 7 * 24 * 60 * 60 * 1000; // Fetch ONLY postings from past 7 days
const CACHE_RETENTION_MS = 48 * 60 * 60 * 1000; // Keep cached postings for 48 hours
const MAX_JOB_AGE_MS = 7 * 24 * 60 * 60 * 1000; // Hard cap: never show postings older than 7 days
const FUTURE_SKEW_TOLERANCE_MS = 5 * 60 * 1000;
const MAX_DETAIL_CACHE = 350;

interface CachedJobEntry {
  job: LiveJobListing;
  cachedAtMs: number;
  expiresAtMs: number;
}

interface LiveSyncCache {
  cachedJobs: Map<string, CachedJobEntry>;
  lastSyncedAtMs: number;
  inFlight: Promise<LiveJobsResponse> | null;
  details: Map<string, { data: LiveJobDetail; expiresAtMs: number }>;
}

const globalSyncStore = globalThis as typeof globalThis & {
  __internsignalLiveSyncCache?: LiveSyncCache;
};

const syncCache: LiveSyncCache =
  globalSyncStore.__internsignalLiveSyncCache ??
  (globalSyncStore.__internsignalLiveSyncCache = {
    cachedJobs: new Map(),
    lastSyncedAtMs: 0,
    inFlight: null,
    details: new Map(),
  });

// Handle HMR or pre-existing singleton shape without cachedJobs
if (!syncCache.cachedJobs) {
  syncCache.cachedJobs = new Map();
}

function parseTimestampMs(iso: string | null): number | null {
  if (!iso) return null;
  const parsed = Date.parse(iso);
  return Number.isFinite(parsed) ? parsed : null;
}

function isWithinFetchWindow7d(iso: string | null, now: number): boolean {
  const ts = parseTimestampMs(iso);
  if (ts === null) return false;
  const ageMs = now - ts;
  return ageMs >= -FUTURE_SKEW_TOLERANCE_MS && ageMs <= FETCH_WINDOW_MS;
}

function isWithinMaxAge7Days(iso: string | null, now: number): boolean {
  const ts = parseTimestampMs(iso);
  if (ts === null) return false;
  const ageMs = now - ts;
  return ageMs >= -FUTURE_SKEW_TOLERANCE_MS && ageMs <= MAX_JOB_AGE_MS;
}

function pruneAndBuildResponse(
  now: number,
  cached: boolean
): LiveJobsResponse {
  const activeJobs: LiveJobListing[] = [];

  for (const [id, entry] of syncCache.cachedJobs.entries()) {
    if (
      entry.expiresAtMs <= now ||
      !isWithinMaxAge7Days(entry.job.publishedAt, now)
    ) {
      syncCache.cachedJobs.delete(id);
      continue;
    }
    activeJobs.push(entry.job);
  }

  activeJobs.sort((a, b) => {
    const tA = a.publishedAt ? Date.parse(a.publishedAt) : 0;
    const tB = b.publishedAt ? Date.parse(b.publishedAt) : 0;
    if (tB !== tA) return tB - tA;
    return a.company.localeCompare(b.company);
  });

  const uniqueCompanies = new Set(activeJobs.map((j) => j.company));
  const syncedAt = syncCache.lastSyncedAtMs || now;

  return {
    jobs: activeJobs,
    sourcesChecked:
      GREENHOUSE_BOARDS.length + ASHBY_BOARDS.length + LEVER_BOARDS.length,
    activeCompanies: uniqueCompanies.size,
    fetchedAt: new Date(syncedAt).toISOString(),
    nextSyncAt: new Date(syncedAt + SYNC_COOLDOWN_MS).toISOString(),
    cached,
  };
}

async function runUpstreamSync(): Promise<LiveJobsResponse> {
  const tasks: Array<Promise<LiveJobListing[]>> = [
    ...GREENHOUSE_BOARDS.map((b) => fetchGreenhouseBoard(b)),
    ...ASHBY_BOARDS.map((b) => fetchAshbyBoard(b)),
    ...LEVER_BOARDS.map((b) => fetchLeverBoard(b)),
  ];

  const settled = await Promise.allSettled(tasks);
  const now = Date.now();

  // Prune any expired (>48h in cache) or stale (>7 days old) entries first
  for (const [id, entry] of syncCache.cachedJobs.entries()) {
    if (
      entry.expiresAtMs <= now ||
      !isWithinMaxAge7Days(entry.job.publishedAt, now)
    ) {
      syncCache.cachedJobs.delete(id);
    }
  }

  // Only ingest upstream postings from the past 7 days
  for (const result of settled) {
    if (result.status !== 'fulfilled') continue;
    for (const job of result.value) {
      if (!isWithinFetchWindow7d(job.publishedAt, now)) continue;
      const publishedMs = parseTimestampMs(job.publishedAt)!;
      const expiresAtMs = Math.min(
        now + CACHE_RETENTION_MS,
        publishedMs + MAX_JOB_AGE_MS
      );
      syncCache.cachedJobs.set(job.id, {
        job,
        cachedAtMs: now,
        expiresAtMs,
      });
    }
  }

  syncCache.lastSyncedAtMs = now;
  return pruneAndBuildResponse(now, false);
}

export async function getLiveJobs(): Promise<LiveJobsResponse> {
  const now = Date.now();

  if (
    syncCache.lastSyncedAtMs > 0 &&
    now - syncCache.lastSyncedAtMs < SYNC_COOLDOWN_MS
  ) {
    return pruneAndBuildResponse(now, true);
  }

  if (syncCache.inFlight) {
    return syncCache.inFlight;
  }

  syncCache.inFlight = runUpstreamSync().finally(() => {
    syncCache.inFlight = null;
  });

  return syncCache.inFlight;
}

function getCachedDetail(id: string): LiveJobDetail | null {
  const entry = syncCache.details.get(id);
  if (!entry) return null;
  if (entry.expiresAtMs <= Date.now()) {
    syncCache.details.delete(id);
    return null;
  }
  return entry.data;
}

function setCachedDetail(id: string, data: LiveJobDetail) {
  if (syncCache.details.size >= MAX_DETAIL_CACHE) {
    const oldestKey = syncCache.details.keys().next().value;
    if (oldestKey) syncCache.details.delete(oldestKey);
  }
  syncCache.details.set(id, {
    data,
    expiresAtMs: Date.now() + SYNC_COOLDOWN_MS,
  });
}

export async function getLiveJobById(
  id: string
): Promise<LiveJobDetail | null> {
  const cached = getCachedDetail(id);
  if (cached) return cached;

  if (id.startsWith('gh-')) {
    const rest = id.slice(3);
    const dashIdx = rest.indexOf('-');
    if (dashIdx === -1) return null;
    const token = rest.slice(0, dashIdx);
    const jobId = rest.slice(dashIdx + 1);

    const board = GREENHOUSE_BOARDS.find((b) => b.token === token);
    if (!board || !/^\d+$/.test(jobId)) return null;

    const url = `https://boards-api.greenhouse.io/v1/boards/${board.token}/jobs/${jobId}`;
    const res = await fetchWithTimeout(url);
    if (!res.ok) return null;
    const job = (await res.json()) as GreenhouseJobRaw;
    if (!job || typeof job.title !== 'string') return null;

    const title = job.title.trim();
    const dept = (job.departments?.[0]?.name || 'Engineering')
      .replace(/^\d+\s+/, '')
      .trim();
    if (!isTechInternship(title, dept)) return null;

    const loc = (job.location?.name || 'Multiple Locations').trim();
    const { paragraphs, bullets } = parseRichHtmlToTextBlocks(job.content || '');
    const joinedText = [...paragraphs, ...bullets].join(' ');

    const detail: LiveJobDetail = {
      id,
      source: 'Greenhouse',
      company: board.company,
      brandKey: board.brandKey,
      companyDomain: board.domain,
      role: title,
      department: dept,
      category: classifyTechCategory(title, dept),
      location: loc,
      workMode: inferWorkMode(title, loc),
      compensation: extractCompensationFromText(joinedText),
      publishedAt: job.updated_at || null,
      applyUrl: safeHttpUrl(job.absolute_url, board.boardUrl),
      boardUrl: board.boardUrl,
      descriptionParagraphs: paragraphs,
      descriptionBullets: bullets,
    };
    setCachedDetail(id, detail);
    return detail;
  }

  if (id.startsWith('ashby-')) {
    const rest = id.slice(6);
    const dashIdx = rest.indexOf('-');
    if (dashIdx === -1) return null;
    const token = rest.slice(0, dashIdx);
    const jobUuid = rest.slice(dashIdx + 1);

    const board = ASHBY_BOARDS.find((b) => b.token === token);
    if (!board || !jobUuid) return null;

    const url = `https://api.ashbyhq.com/posting-api/job-board/${board.token}?includeCompensation=true`;
    const res = await fetchWithTimeout(url);
    if (!res.ok) return null;
    const data = (await res.json()) as { jobs?: AshbyJobRaw[] };
    const job = (data.jobs || []).find((j) => j.id === jobUuid);
    if (!job || typeof job.title !== 'string') return null;

    const title = job.title.trim();
    const dept = (job.department || job.team || 'Engineering').trim();
    if (!isTechInternship(title, dept)) return null;

    const loc = (job.location || 'Remote / Office').trim();
    const { paragraphs, bullets } = parsePlainDescription(
      job.descriptionPlain || ''
    );
    const compSummary =
      job.compensation?.compensationTierSummary ||
      job.compensation?.scrapeableCompensationSalarySummary ||
      extractCompensationFromText(job.descriptionPlain || '');

    const detail: LiveJobDetail = {
      id,
      source: 'Ashby',
      company: board.company,
      brandKey: board.brandKey,
      companyDomain: board.domain,
      role: title,
      department: dept,
      category: classifyTechCategory(title, dept),
      location: loc,
      workMode: inferWorkMode(title, loc, job.workplaceType, job.isRemote),
      compensation: compSummary ? compSummary.trim() : null,
      publishedAt: job.publishedAt || null,
      applyUrl: safeHttpUrl(job.jobUrl || job.applyUrl, board.boardUrl),
      boardUrl: board.boardUrl,
      descriptionParagraphs: paragraphs,
      descriptionBullets: bullets,
    };
    setCachedDetail(id, detail);
    return detail;
  }

  if (id.startsWith('lever-')) {
    const rest = id.slice(6);
    const dashIdx = rest.indexOf('-');
    if (dashIdx === -1) return null;
    const token = rest.slice(0, dashIdx);
    const jobUuid = rest.slice(dashIdx + 1);

    const board = LEVER_BOARDS.find((b) => b.token === token);
    if (!board || !jobUuid) return null;

    const url = `https://api.lever.co/v0/postings/${board.token}/${jobUuid}`;
    const res = await fetchWithTimeout(url);
    if (!res.ok) return null;
    const job = (await res.json()) as LeverJobRaw;
    if (!job || typeof job.text !== 'string') return null;

    const title = job.text.trim();
    const dept = (
      job.categories?.department ||
      job.categories?.team ||
      'Engineering'
    ).trim();
    if (!isTechInternship(title, dept)) return null;

    const loc = (job.categories?.location || 'Multiple Locations').trim();
    const { paragraphs, bullets: plainBullets } = parsePlainDescription(
      job.descriptionPlain || ''
    );
    const listHtml = (job.lists || []).map((l) => l.content || '').join('\n');
    const { bullets: listBullets } = parseRichHtmlToTextBlocks(listHtml);
    const bullets = [...listBullets, ...plainBullets].slice(0, 18);

    const detail: LiveJobDetail = {
      id,
      source: 'Lever',
      company: board.company,
      brandKey: board.brandKey,
      companyDomain: board.domain,
      role: title,
      department: dept,
      category: classifyTechCategory(title, dept),
      location: loc,
      workMode: inferWorkMode(title, loc, job.workplaceType),
      compensation: extractCompensationFromText(job.descriptionPlain || ''),
      publishedAt:
        typeof job.createdAt === 'number' && Number.isFinite(job.createdAt)
          ? new Date(job.createdAt).toISOString()
          : null,
      applyUrl: safeHttpUrl(job.hostedUrl || job.applyUrl, board.boardUrl),
      boardUrl: board.boardUrl,
      descriptionParagraphs: paragraphs,
      descriptionBullets: bullets,
    };
    setCachedDetail(id, detail);
    return detail;
  }

  return null;
}
