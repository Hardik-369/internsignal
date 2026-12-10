import Image from 'next/image';
import mascotLogo from '@/src/assets/images/internindex_mascot_logo_1796909113217.jpg';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  priority?: boolean;
}

const SIZE_MAP = {
  sm: { box: 'h-7 w-7 rounded-xl', px: 28 },
  md: { box: 'h-9 w-9 rounded-xl', px: 36 },
  lg: { box: 'h-11 w-11 rounded-2xl', px: 44 },
} as const;

export function BrandMark({ size = 'sm', priority = false }: BrandMarkProps) {
  const { box, px } = SIZE_MAP[size];

  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden border border-[#0066FF]/20 bg-[#0066FF] shadow-[0_1px_2px_rgba(9,13,22,0.06)] ${box}`}
    >
      <Image
        src={mascotLogo}
        alt="InternSignal mascot logo"
        width={px}
        height={px}
        priority={priority}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
      />
    </span>
  );
}
