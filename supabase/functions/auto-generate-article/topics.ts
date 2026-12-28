// Pure helpers for weekly trending-topic discovery (testable without network).
const STOP = new Set(["the","a","an","of","for","in","on","and","to","with","how","what","is","are","your","you","guide","2025","2026","2027","india","vs"]);

export function tokens(s: string): Set<string> {
  return new Set(s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)));
}

export function jaccard(a: string, b: string): number {
  const A = tokens(a), B = tokens(b);
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const t of A) if (B.has(t)) inter++;
  return inter / (A.size + B.size - inter);
}

export const SIMILARITY_LIMIT = 0.5;

export function isDuplicate(candidate: string, existing: string[]): boolean {
  return existing.some((e) => jaccard(candidate, e) >= SIMILARITY_LIMIT);
}

/** Failed drafts are not articles and must not reserve a topic indefinitely. */
export function publishedTopicKeywords(history: Array<{ keyword: string; post_id: string | null }>): string[] {
  return history.filter(row => Boolean(row.post_id)).map(row => row.keyword);
}

export type Scope = "local" | "india" | "global";

/** Calendar-week rotation anchored to the November 30 local article, in Indian time. */
export function preferredScope(now: Date = new Date()): Scope {
  const cycle: Scope[] = ["local", "india", "local", "global"];
  const anchor = Date.UTC(2026, 10, 30);
  const week = Math.floor((now.getTime() + 330 * 60000 - anchor) / (7 * 86400000));
  return cycle[((week % cycle.length) + cycle.length) % cycle.length];
}

/** No other reach may replace this week's scope, even when its score is higher. */
export function scopeCandidates<T extends { scope: Scope }>(candidates: T[], scope: Scope): T[] {
  return candidates.filter(candidate => candidate.scope === scope);
}

/** ISO week label like 2026-W46, used for once-per-week limits. */
export function isoWeek(d: Date): string {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = t.getUTCFullYear();
  const wk = Math.ceil(((t.getTime() - Date.UTC(y, 0, 1)) / 86400000 + 1) / 7);
  return `${y}-W${String(wk).padStart(2, "0")}`;
}

export function normalize(s: string): string {
  return [...tokens(s)].sort().join(" ");
}

/** Only successful publication proves a paused generator has recovered. */
export function weeklyPublicationState(week: string) {
  return { last_week: week, paused_reason: null };
}
