const buckets = new Map();

export function rateLimit(key, limit, windowMs) {
  const now = Date.now();

  if (buckets.size > 10000) {
    for (const [k, b] of buckets) if (b.reset < now) buckets.delete(k);
  }

  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }
  b.count += 1;
  return {
    ok: b.count <= limit,
    retryAfter: Math.ceil((b.reset - now) / 1000),
  };
}
