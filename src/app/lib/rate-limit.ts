// Sliding-window rate limiter kept in memory.
// On Vercel, Fluid Compute reuses function instances, so this catches bursts
// from one client hitting the same instance. It is not shared across
// instances or regions: pair it with a Vercel Firewall rate-limit rule on
// /api/subscribe for a hard, global limit.

const hits = new Map<string, number[]>();
let lastSweep = Date.now();

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();

  // Drop stale keys every few minutes so the map can't grow without bound.
  if (now - lastSweep > 5 * 60_000) {
    for (const [k, times] of hits) {
      if (times[times.length - 1] < now - windowMs) hits.delete(k);
    }
    lastSweep = now;
  }

  const recent = (hits.get(key) ?? []).filter((t) => t > now - windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}
