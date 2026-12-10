export interface RateLimitOptions {
  limit: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAtMs: number;
  retryAfterSeconds: number;
}

interface RateLimitBucket {
  count: number;
  resetAtMs: number;
}

const MAX_BUCKETS = 2000;

const globalStore = globalThis as typeof globalThis & {
  __internsignalRateLimitBuckets?: Map<string, RateLimitBucket>;
};

const buckets =
  globalStore.__internsignalRateLimitBuckets ??
  (globalStore.__internsignalRateLimitBuckets = new Map<
    string,
    RateLimitBucket
  >());

function pruneExpired(now: number) {
  for (const [key, bucket] of buckets.entries()) {
    if (bucket.resetAtMs <= now) {
      buckets.delete(key);
    }
  }
  // Enforce hard upper bound to prevent memory growth under synthetic header rotation
  if (buckets.size >= MAX_BUCKETS) {
    const oldestKey = buckets.keys().next().value;
    if (oldestKey) buckets.delete(oldestKey);
  }
}

export function checkRateLimit(
  clientKey: string,
  options: RateLimitOptions
): RateLimitResult {
  const now = Date.now();
  const key = clientKey.slice(0, 64) || 'unknown';

  const existing = buckets.get(key);
  if (!existing || existing.resetAtMs <= now) {
    if (buckets.size >= MAX_BUCKETS) {
      pruneExpired(now);
    }
    const resetAtMs = now + options.windowMs;
    buckets.set(key, { count: 1, resetAtMs });
    return {
      allowed: true,
      limit: options.limit,
      remaining: Math.max(0, options.limit - 1),
      resetAtMs,
      retryAfterSeconds: Math.ceil(options.windowMs / 1000),
    };
  }

  if (existing.count >= options.limit) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((existing.resetAtMs - now) / 1000)
    );
    return {
      allowed: false,
      limit: options.limit,
      remaining: 0,
      resetAtMs: existing.resetAtMs,
      retryAfterSeconds,
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    limit: options.limit,
    remaining: Math.max(0, options.limit - existing.count),
    resetAtMs: existing.resetAtMs,
    retryAfterSeconds: Math.max(
      1,
      Math.ceil((existing.resetAtMs - now) / 1000)
    ),
  };
}
