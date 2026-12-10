import { NextRequest, NextResponse } from 'next/server';
import { getLiveJobs } from '@/lib/live-jobs';
import { checkRateLimit } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 10;

function getClientIdentifier(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'local-client';
}

export async function GET(req: NextRequest) {
  const clientId = getClientIdentifier(req);
  const rate = checkRateLimit(`api-jobs:${clientId}`, {
    limit: MAX_REQUESTS_PER_WINDOW,
    windowMs: WINDOW_MS,
  });

  const rateHeaders = {
    'X-RateLimit-Limit': String(rate.limit),
    'X-RateLimit-Remaining': String(rate.remaining),
    'X-RateLimit-Reset': String(Math.ceil(rate.resetAtMs / 1000)),
  };

  if (!rate.allowed) {
    const waitMinutes = Math.max(1, Math.ceil(rate.retryAfterSeconds / 60));
    return NextResponse.json(
      {
        error: `Rate limit reached. You can request this endpoint again in ${waitMinutes} min.`,
        retryAfterSeconds: rate.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          ...rateHeaders,
          'Retry-After': String(rate.retryAfterSeconds),
        },
      }
    );
  }

  try {
    const payload = await getLiveJobs();
    return NextResponse.json(payload, {
      status: 200,
      headers: {
        ...rateHeaders,
        'X-Sync-Cooldown-Seconds': '900',
        ...(payload.nextSyncAt
          ? { 'X-Next-Sync-At': payload.nextSyncAt }
          : {}),
        'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=1800',
      },
    });
  } catch (error) {
    console.error('Failed to fetch live tech internships:', error);
    return NextResponse.json(
      {
        error:
          'Unable to reach public job board APIs right now. Please try again shortly.',
      },
      { status: 502, headers: rateHeaders }
    );
  }
}
