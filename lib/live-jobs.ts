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

async function fetchWithTimeout(url: string, timeoutMs = 6000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'InternSignal/1.0' },
      next: { revalidate: 900 },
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

const SYNC_COOLDOWN_MS = 15 * 60 * 1000; // 15 minutes
const MAX_DETAIL_CACHE = 250;

interface LiveSyncCache {
  payload: LiveJobsResponse | null;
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
    payload: null,
    lastSyncedAtMs: 0,
    inFlight: null,
    details: new Map(),
  });

async function runUpstreamSync(): Promise<LiveJobsResponse> {
  const tasks: Array<Promise<LiveJobListing[]>> = [
    ...GREENHOUSE_BOARDS.map((b) => fetchGreenhouseBoard(b)),
    ...ASHBY_BOARDS.map((b) => fetchAshbyBoard(b)),
  ];

  const settled = await Promise.allSettled(tasks);
  const allJobs: LiveJobListing[] = [];

  for (const result of settled) {
    if (result.status === 'fulfilled') {
      allJobs.push(...result.value);
    }
  }

  allJobs.sort((a, b) => {
    const tA = a.publishedAt ? Date.parse(a.publishedAt) : 0;
    const tB = b.publishedAt ? Date.parse(b.publishedAt) : 0;
    if (tB !== tA) return tB - tA;
    return a.company.localeCompare(b.company);
  });

  const uniqueCompanies = new Set(allJobs.map((j) => j.company));
  const now = Date.now();
  const response: LiveJobsResponse = {
    jobs: allJobs,
    sourcesChecked: GREENHOUSE_BOARDS.length + ASHBY_BOARDS.length,
    activeCompanies: uniqueCompanies.size,
    fetchedAt: new Date(now).toISOString(),
    nextSyncAt: new Date(now + SYNC_COOLDOWN_MS).toISOString(),
    cached: false,
  };

  syncCache.payload = response;
  syncCache.lastSyncedAtMs = now;
  return response;
}

export async function getLiveJobs(): Promise<LiveJobsResponse> {
  const now = Date.now();

  if (
    syncCache.payload &&
    now - syncCache.lastSyncedAtMs < SYNC_COOLDOWN_MS
  ) {
    return {
      ...syncCache.payload,
      nextSyncAt: new Date(
        syncCache.lastSyncedAtMs + SYNC_COOLDOWN_MS
      ).toISOString(),
      cached: true,
    };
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

  return null;
}
