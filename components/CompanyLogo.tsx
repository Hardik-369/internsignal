'use client';

import {
  IconBrandCloudflare,
  IconBrandCoinbase,
  IconBrandDatabricks,
  IconBrandDiscord,
  IconBrandFigma,
  IconBrandGithub,
  IconBrandGoogle,
  IconBrandMeta,
  IconBrandMongodb,
  IconBrandNotion,
  IconBrandOpenai,
  IconBrandPinterest,
  IconBrandSnowflake,
  IconBrandStripe,
  IconBrandSupabase,
  IconBrandVercel,
} from '@tabler/icons-react';

interface CompanyLogoProps {
  brandKey: string;
  company: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: { box: 'h-8 w-8 rounded-xl', icon: 'h-4 w-4', mono: 'text-[11px]' },
  md: { box: 'h-10 w-10 rounded-xl', icon: 'h-5 w-5', mono: 'text-xs' },
  lg: { box: 'h-14 w-14 rounded-2xl', icon: 'h-7 w-7', mono: 'text-base' },
};

const BRAND_META: Record<
  string,
  { bg: string; fg: string; border: string; monogram?: string }
> = {
  stripe: {
    bg: 'bg-[#635BFF]',
    fg: 'text-white',
    border: 'border-[#635BFF]',
  },
  databricks: {
    bg: 'bg-[#FFF3F0]',
    fg: 'text-[#FF3621]',
    border: 'border-[#FFD5CC]',
  },
  figma: {
    bg: 'bg-[#FFF4F0]',
    fg: 'text-[#F24E1E]',
    border: 'border-[#FFD8CC]',
  },
  cloudflare: {
    bg: 'bg-[#FFF7ED]',
    fg: 'text-[#F38020]',
    border: 'border-[#FED7AA]',
  },
  coinbase: {
    bg: 'bg-[#0052FF]',
    fg: 'text-white',
    border: 'border-[#0052FF]',
  },
  robinhood: {
    bg: 'bg-[#090D16]',
    fg: 'text-[#C3F53C]',
    border: 'border-[#090D16]',
    monogram: 'RH',
  },
  scaleai: {
    bg: 'bg-[#111827]',
    fg: 'text-white',
    border: 'border-[#111827]',
    monogram: 'SC',
  },
  duolingo: {
    bg: 'bg-[#ECFCCB]',
    fg: 'text-[#4D7C0F]',
    border: 'border-[#BEF264]',
    monogram: 'DL',
  },
  datadog: {
    bg: 'bg-[#FAF5FF]',
    fg: 'text-[#632CA6]',
    border: 'border-[#E9D5FF]',
    monogram: 'DD',
  },
  brex: {
    bg: 'bg-[#FFF7ED]',
    fg: 'text-[#EA580C]',
    border: 'border-[#FED7AA]',
    monogram: 'BX',
  },
  pinterest: {
    bg: 'bg-[#FEF2F2]',
    fg: 'text-[#E60023]',
    border: 'border-[#FECACA]',
  },
  affirm: {
    bg: 'bg-[#EEF2FF]',
    fg: 'text-[#4F46E5]',
    border: 'border-[#C7D2FE]',
    monogram: 'AF',
  },
  lyft: {
    bg: 'bg-[#FDF2F8]',
    fg: 'text-[#FF00BF]',
    border: 'border-[#FBCFE8]',
    monogram: 'LY',
  },
  imc: {
    bg: 'bg-[#0A2540]',
    fg: 'text-white',
    border: 'border-[#0A2540]',
    monogram: 'IM',
  },
  jumptrading: {
    bg: 'bg-[#1E293B]',
    fg: 'text-white',
    border: 'border-[#1E293B]',
    monogram: 'JT',
  },
  mongodb: {
    bg: 'bg-[#ECFDF5]',
    fg: 'text-[#00684A]',
    border: 'border-[#A7F3D0]',
  },
  notion: {
    bg: 'bg-white',
    fg: 'text-[#090D16]',
    border: 'border-slate-200',
  },
  ramp: {
    bg: 'bg-[#FEFCE8]',
    fg: 'text-[#854D0E]',
    border: 'border-[#FEF08A]',
    monogram: 'RM',
  },
  perplexity: {
    bg: 'bg-[#ECFEFF]',
    fg: 'text-[#0E7490]',
    border: 'border-[#A5F3FC]',
    monogram: 'PX',
  },
  snowflake: {
    bg: 'bg-[#F0F9FF]',
    fg: 'text-[#29B5E8]',
    border: 'border-[#BAE6FD]',
  },
  vercel: {
    bg: 'bg-[#090D16]',
    fg: 'text-white',
    border: 'border-[#090D16]',
  },
  openai: {
    bg: 'bg-[#F0FDF9]',
    fg: 'text-[#10A37F]',
    border: 'border-[#CCFBEF]',
  },
  google: {
    bg: 'bg-white',
    fg: 'text-[#4285F4]',
    border: 'border-slate-200',
  },
  meta: {
    bg: 'bg-[#EFF6FF]',
    fg: 'text-[#0866FF]',
    border: 'border-[#BFDBFE]',
  },
  github: {
    bg: 'bg-[#090D16]',
    fg: 'text-white',
    border: 'border-[#090D16]',
  },
  supabase: {
    bg: 'bg-[#ECFDF5]',
    fg: 'text-[#16A34A]',
    border: 'border-[#BBF7D0]',
  },
  discord: {
    bg: 'bg-[#5865F2]',
    fg: 'text-white',
    border: 'border-[#5865F2]',
  },
  airbnb: {
    bg: 'bg-[#FFF1F2]',
    fg: 'text-[#FF5A5F]',
    border: 'border-[#FECDD3]',
    monogram: 'AB',
  },
  roblox: {
    bg: 'bg-[#090D16]',
    fg: 'text-white',
    border: 'border-[#090D16]',
    monogram: 'RB',
  },
  samsara: {
    bg: 'bg-[#EFF6FF]',
    fg: 'text-[#0066FF]',
    border: 'border-[#BFDBFE]',
    monogram: 'SM',
  },
  verkada: {
    bg: 'bg-[#F8FAFC]',
    fg: 'text-[#090D16]',
    border: 'border-slate-300',
    monogram: 'VK',
  },
  waymo: {
    bg: 'bg-[#ECFDF5]',
    fg: 'text-[#059669]',
    border: 'border-[#A7F3D0]',
    monogram: 'WM',
  },
  spacex: {
    bg: 'bg-[#090D16]',
    fg: 'text-[#60A5FA]',
    border: 'border-[#090D16]',
    monogram: 'SX',
  },
  block: {
    bg: 'bg-[#F8FAFC]',
    fg: 'text-[#090D16]',
    border: 'border-slate-300',
    monogram: 'SQ',
  },
  replit: {
    bg: 'bg-[#FFF7ED]',
    fg: 'text-[#F26207]',
    border: 'border-[#FED7AA]',
    monogram: 'RP',
  },
  modal: {
    bg: 'bg-[#F0FDF4]',
    fg: 'text-[#15803D]',
    border: 'border-[#BBF7D0]',
    monogram: 'MD',
  },
  benchling: {
    bg: 'bg-[#EEF2FF]',
    fg: 'text-[#4338CA]',
    border: 'border-[#C7D2FE]',
    monogram: 'BN',
  },
  palantir: {
    bg: 'bg-[#090D16]',
    fg: 'text-white',
    border: 'border-[#090D16]',
    monogram: 'PL',
  },
  zoox: {
    bg: 'bg-[#F0F9FF]',
    fg: 'text-[#0284C7]',
    border: 'border-[#BAE6FD]',
    monogram: 'ZX',
  },
  lucidmotors: {
    bg: 'bg-[#090D16]',
    fg: 'text-[#E2E8F0]',
    border: 'border-[#090D16]',
    monogram: 'LC',
  },
  riotgames: {
    bg: 'bg-[#FEF2F2]',
    fg: 'text-[#D13639]',
    border: 'border-[#FECACA]',
    monogram: 'RG',
  },
  mercury: {
    bg: 'bg-[#EEF2FF]',
    fg: 'text-[#4F46E5]',
    border: 'border-[#C7D2FE]',
    monogram: 'MC',
  },
};

function getInitials(company: string): string {
  const words = company
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return (words[0] || 'CO').slice(0, 2).toUpperCase();
}

export function CompanyLogo({
  brandKey,
  company,
  size = 'md',
}: CompanyLogoProps) {
  const s = SIZE_CLASSES[size];
  const meta = BRAND_META[brandKey] ?? {
    bg: 'bg-[#F8FAFC]',
    fg: 'text-[#090D16]',
    border: 'border-slate-200',
    monogram: getInitials(company),
  };

  const renderGlyph = () => {
    switch (brandKey) {
      case 'stripe':
        return <IconBrandStripe className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'databricks':
        return <IconBrandDatabricks className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'figma':
        return <IconBrandFigma className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'cloudflare':
        return <IconBrandCloudflare className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'coinbase':
        return <IconBrandCoinbase className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'pinterest':
        return <IconBrandPinterest className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'mongodb':
        return <IconBrandMongodb className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'notion':
        return <IconBrandNotion className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'snowflake':
        return <IconBrandSnowflake className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'vercel':
        return <IconBrandVercel className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'openai':
        return <IconBrandOpenai className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'google':
        return <IconBrandGoogle className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'meta':
        return <IconBrandMeta className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'github':
        return <IconBrandGithub className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'supabase':
        return <IconBrandSupabase className={s.icon} stroke={1.75} aria-hidden="true" />;
      case 'discord':
        return <IconBrandDiscord className={s.icon} stroke={1.75} aria-hidden="true" />;
      default:
        return (
          <span className={`font-mono font-bold tracking-tight ${s.mono}`}>
            {meta.monogram ?? getInitials(company)}
          </span>
        );
    }
  };

  return (
    <span
      title={`${company} logo`}
      className={`inline-flex shrink-0 items-center justify-center border ${s.box} ${meta.bg} ${meta.fg} ${meta.border}`}
    >
      {renderGlyph()}
    </span>
  );
}
