'use client';

import { IconBookmark, IconBookmarkFilled } from '@tabler/icons-react';
import type { LiveJobListing } from '@/data/internships';
import { useSavedJobs } from '@/hooks/use-saved-jobs';

interface SaveJobButtonProps {
  job: LiveJobListing;
  variant?: 'icon' | 'pill' | 'button';
  onToggle?: (saved: boolean) => void;
}

export function SaveJobButton({
  job,
  variant = 'icon',
  onToggle,
}: SaveJobButtonProps) {
  const { isSaved, toggleSave } = useSavedJobs();
  const saved = isSaved(job.id);

  const handleClick = () => {
    const nextSaved = toggleSave(job);
    onToggle?.(nextSaved);
  };

  if (variant === 'button') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={saved}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${
          saved
            ? 'border-[#0066FF] bg-[#F0F7FF] text-[#0066FF]'
            : 'border-slate-200 bg-white text-[#090D16] hover:border-[#0066FF] hover:text-[#0066FF]'
        }`}
      >
        {saved ? (
          <IconBookmarkFilled className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <IconBookmark className="h-3.5 w-3.5" stroke={1.5} aria-hidden="true" />
        )}
        <span>{saved ? 'Saved Role' : 'Save Role'}</span>
      </button>
    );
  }

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={saved}
        aria-label={saved ? `Unsave ${job.company} ${job.role}` : `Save ${job.company} ${job.role}`}
        className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${
          saved
            ? 'border-[#0066FF] bg-[#F0F7FF] text-[#0066FF]'
            : 'border-slate-200 bg-white text-[#475569] hover:border-[#0066FF] hover:text-[#0066FF]'
        }`}
      >
        {saved ? (
          <IconBookmarkFilled className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <IconBookmark className="h-3.5 w-3.5" stroke={1.5} aria-hidden="true" />
        )}
        <span>{saved ? 'Saved' : 'Save'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      title={saved ? 'Remove from saved roles' : 'Save role to browser'}
      aria-label={saved ? `Unsave ${job.company} ${job.role}` : `Save ${job.company} ${job.role}`}
      className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${
        saved
          ? 'border-[#0066FF] bg-[#F0F7FF] text-[#0066FF]'
          : 'border-slate-200 bg-white text-[#64748B] hover:border-[#0066FF] hover:text-[#0066FF]'
      }`}
    >
      {saved ? (
        <IconBookmarkFilled className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <IconBookmark className="h-3.5 w-3.5" stroke={1.5} aria-hidden="true" />
      )}
    </button>
  );
}
