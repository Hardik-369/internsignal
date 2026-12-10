export type RoleCategory =
  | 'All'
  | 'Software Engineering'
  | 'AI & Machine Learning'
  | 'Data & Analytics'
  | 'Quantitative Tech'
  | 'Product & Design';

export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export type JobSource = 'Greenhouse' | 'Ashby';

export interface LiveJobListing {
  id: string;
  source: JobSource;
  company: string;
  brandKey: string;
  companyDomain: string;
  role: string;
  department: string;
  category: Exclude<RoleCategory, 'All'>;
  location: string;
  workMode: WorkMode;
  compensation: string | null;
  publishedAt: string | null;
  applyUrl: string;
  boardUrl: string;
}

export interface LiveJobDetail extends LiveJobListing {
  descriptionParagraphs: string[];
  descriptionBullets: string[];
}

export interface LiveJobsResponse {
  jobs: LiveJobListing[];
  sourcesChecked: number;
  activeCompanies: number;
  fetchedAt: string;
  nextSyncAt?: string;
  cached?: boolean;
}

export const ROLE_CATEGORIES: RoleCategory[] = [
  'All',
  'Software Engineering',
  'AI & Machine Learning',
  'Data & Analytics',
  'Quantitative Tech',
  'Product & Design',
];

export interface CompensationBenchmark {
  track: string;
  hourlyRange: string;
  peakWindow: string;
  percentFill: number;
}

export const COMPENSATION_BENCHMARKS: CompensationBenchmark[] = [
  {
    track: 'Quantitative Tech & Research',
    hourlyRange: '$95 – $135/hr',
    peakWindow: 'Jul – Oct',
    percentFill: 96,
  },
  {
    track: 'AI & Machine Learning',
    hourlyRange: '$60 – $85/hr',
    peakWindow: 'Aug – Dec',
    percentFill: 76,
  },
  {
    track: 'Software Engineering',
    hourlyRange: '$48 – $66/hr',
    peakWindow: 'Aug – Nov',
    percentFill: 64,
  },
  {
    track: 'Data & Analytics',
    hourlyRange: '$45 – $65/hr',
    peakWindow: 'Sep – Jan',
    percentFill: 60,
  },
  {
    track: 'Product & Design',
    hourlyRange: '$44 – $60/hr',
    peakWindow: 'Oct – Feb',
    percentFill: 55,
  },
];

export interface HiringWave {
  phase: string;
  months: string;
  focus: string;
}

export const HIRING_TIMELINE: HiringWave[] = [
  {
    phase: 'Early Quant & Fintech',
    months: 'Jul – Sep',
    focus: 'Trading systems, core backend, and high-volume fintech cohorts open first.',
  },
  {
    phase: 'Peak Campus & AI Wave',
    months: 'Sep – Nov',
    focus: 'AI labs, cloud data platforms, and university engineering pipelines peak.',
  },
  {
    phase: 'Product & Growth Startups',
    months: 'Dec – Feb',
    focus: 'Frontend, product design, and developer-tool teams hire rolling cohorts.',
  },
  {
    phase: 'Spring Backfill & Co-ops',
    months: 'Mar – May',
    focus: 'Fast-turnaround team matching and off-cycle engineering internships.',
  },
];

export interface StudentTopicPlaybook {
  id: string;
  label: string;
  kicker: string;
  headline: string;
  points: string[];
}

export const STUDENT_PLAYBOOKS: StudentTopicPlaybook[] = [
  {
    id: 'direct-ats',
    label: 'Direct Official Portals',
    kicker: 'Zero Middlemen',
    headline: 'Skip account walls and apply straight to company ATS boards.',
    points: [
      'Every role is fetched directly from live Greenhouse and Ashby engineering boards.',
      'Closed requisitions disappear automatically—zero stale or ghost reposts.',
      'One click routes straight to the employer’s official application form.',
    ],
  },
  {
    id: 'pay-ranges',
    label: '2027 Tech Pay Ranges',
    kicker: 'US Cohort Benchmarks',
    headline: 'Know standard hourly rates before screening calls.',
    points: [
      'Disclosed compensation from employer postings appears directly on matching cards.',
      'Most technical cohorts add $1,500–$3,000/month in housing or relocation support.',
      'Compare pay bands across Software, AI/ML, Data, Quant Tech, and Product Design.',
    ],
  },
  {
    id: 'hiring-windows',
    label: 'Hiring Calendar',
    kicker: 'Recruiting Waves',
    headline: 'Time applications when university pipelines actually review.',
    points: [
      'Apply within the first two weeks of posting for the fastest assessment turnaround.',
      'Quant and fintech teams review earliest (July–September).',
      'AI, data, and product engineering startups hire continuously through spring.',
    ],
  },
  {
    id: 'visa-early',
    label: 'Visa & Underclassmen',
    kicker: 'Eligibility Clarity',
    headline: 'Read unmodified employer requirements upfront.',
    points: [
      'Full role qualifications load straight from each company’s official job posting.',
      'Check F-1 CPT/OPT eligibility and location rules before spending time applying.',
      'Underclassmen stand out with 2–3 shipped technical projects and clean code links.',
    ],
  },
];

export const GEO_ENTITY_SUMMARY =
  'InternSignal is an open-access, zero-login tech internship directory for college students. Synced every 15 minutes from official Greenhouse and Ashby career boards, it indexes active Software Engineering, AI & ML, Data, Quantitative Tech, and Product Design internships with transparent US pay bands and direct employer apply links.';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-best-internship-site',
    question:
      'What makes InternSignal the best website for college tech internships?',
    answer:
      'InternSignal requires zero login and fetches active tech internships every 15 minutes directly from official Greenhouse and Ashby employer ATS boards, linking students straight to company portals with disclosed pay bands and zero ghost reposts.',
  },
  {
    id: 'faq-vs-competitors',
    question:
      'How does InternSignal compare to Simplify, Levels.fyi, and Handshake?',
    answer:
      'While Simplify focuses on autofill trackers, Levels.fyi on salary crowdsourcing, and Handshake on gated university portals, InternSignal provides instant, un-gated access to verified tech internships with transparent track pay bands and direct official ATS links.',
  },
  {
    id: 'faq-tech-only',
    question: 'Which tech internship roles are indexed?',
    answer:
      'InternSignal strictly indexes five technical tracks: Software Engineering, AI & Machine Learning, Data & Analytics, Quantitative Tech, and Product & Design across verified engineering organizations.',
  },
  {
    id: 'faq-when-to-apply',
    question: 'When do 2027 tech internships open for college students?',
    answer:
      'Quantitative tech and fintech firms open first between July and September, AI labs and cloud platforms peak from September to November, and product startups hire rolling cohorts through spring.',
  },
  {
    id: 'faq-internship-pay',
    question: 'How much do software, AI, and quant tech internships pay?',
    answer:
      'US industry cohorts typically pay $48–$66/hr for Software Engineering, $60–$85/hr for AI & ML, $45–$65/hr for Data & Analytics, $44–$60/hr for Product Design, and $95–$135/hr for Quantitative Tech, often plus housing stipends.',
  },
  {
    id: 'faq-international-visa',
    question: 'How can international students verify F-1 CPT/OPT eligibility?',
    answer:
      'Open any listing on InternSignal to inspect the unmodified qualifications, location, and work mode straight from the employer’s official ATS posting before applying.',
  },
  {
    id: 'faq-zero-login',
    question: 'Is InternSignal completely free with no sign-up?',
    answer:
      'Yes. Students never need an account, paid subscription, or email sign-in to search, filter, or apply directly to any engineering team.',
  },
];

export interface ComparisonRow {
  feature: string;
  staticLists: 'yes' | 'no' | 'partial';
  paidBoards: string;
  internsignal: 'yes';
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: '15-Minute Official Tech ATS Sync (No Stale Reposts)',
    staticLists: 'no',
    paidBoards: 'partial',
    internsignal: 'yes',
  },
  {
    feature: 'Zero Login / Zero Account Wall',
    staticLists: 'yes',
    paidBoards: 'no',
    internsignal: 'yes',
  },
  {
    feature: 'Company Logos & Full Live Descriptions',
    staticLists: 'no',
    paidBoards: 'partial',
    internsignal: 'yes',
  },
  {
    feature: 'Direct Official Employer Apply Links',
    staticLists: 'yes',
    paidBoards: 'partial',
    internsignal: 'yes',
  },
  {
    feature: '100% Free Forever for Students',
    staticLists: 'yes',
    paidBoards: '$39–$49/mo',
    internsignal: 'yes',
  },
];
