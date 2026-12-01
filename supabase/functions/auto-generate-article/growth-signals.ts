// Reads the Monday growth engine's stored snapshot (Google Search Console, Google Business Profile,
// Bing, Semrush and local demand research) so the weekly article reuses it without extra paid calls.
import { localDemandSources } from "../_shared/demand-research.ts";
import { publicationDate, publisherUrl, type NewsSource } from "../_shared/news-rules.ts";

export type GrowthSignals = {
  week: string | null;
  searchQueries: string[];
  semrushKeywords: string[];
  semrushQuestions: string[];
  googleBusiness: { calls: number; websiteClicks: number; directions: number } | null;
  demandSources: NewsSource[];
};

export const EMPTY_SIGNALS: GrowthSignals = { week: null, searchQueries: [], semrushKeywords: [], semrushQuestions: [], googleBusiness: null, demandSources: [] };

const BUYER = /manpower|labou?r|\bpf\b|complian|staffing|contractor|industrial|factory|housekeeping|security|epf|esic|wage|worker|outsourc|gidc|supervisor|helper/i;
const NOISE = /\bjobs?\b|vacanc|salary|naukri|home cleaning|house cleaning|login|meaning|definition|\bpdf\b|shivraj/i;
const list = (v: unknown): Record<string, unknown>[] => Array.isArray(v) ? v.filter((x): x is Record<string, unknown> => !!x && typeof x === "object") : [];
const text = (v: unknown) => typeof v === "string" ? v.trim().slice(0, 120) : "";
const buyer = (phrases: string[], max: number) => [...new Set(phrases.map(p => p.toLowerCase()).filter(p => p && BUYER.test(p) && !NOISE.test(p)))].slice(0, max);

/** Turns one stored growth report into buyer-only search phrases and still-fresh local evidence. */
export function growthSignals(report: { week?: unknown; metrics?: unknown; opportunities?: unknown } | null, now = new Date()): GrowthSignals {
  if (!report?.metrics || typeof report.metrics !== "object") return EMPTY_SIGNALS;
  const m = report.metrics as Record<string, unknown>;
  const bing = (m.bing ?? {}) as Record<string, unknown>;
  const semrush = (m.semrush ?? {}) as Record<string, unknown>;
  const nearWins = list(report.opportunities).filter(o => o.type === "near_page_one").map(o => text(o.query));
  const searchQueries = buyer([...nearWins, ...list(m.topQueries).map(q => text(q.query)), ...list(bing.topQueries).map(q => text(q.query))], 10);
  const semrushKeywords = buyer(list(semrush.keywords).map(k => text(k.keyword)), 6);
  const semrushQuestions = buyer(Array.isArray(semrush.questions) ? semrush.questions.map(text) : [], 5);
  const gb = m.googleBusiness && typeof m.googleBusiness === "object" ? m.googleBusiness as Record<string, unknown> : null;
  const googleBusiness = gb ? { calls: Number(gb.CALL_CLICKS) || 0, websiteClicks: Number(gb.WEBSITE_CLICKS) || 0, directions: Number(gb.BUSINESS_DIRECTION_REQUESTS) || 0 } : null;
  // Stored evidence is re-checked now: only dated, local, last-seven-days items may support an article.
  const demand = list((m.demandResearch as Record<string, unknown> | undefined)?.sources).flatMap((s): NewsSource[] => {
    const url = publisherUrl(s.url), date = publicationDate(s.date, now), title = text(s.title);
    return url && date && title ? [{ title, url, date, source: text(s.source) || new URL(url).hostname, summary: typeof s.summary === "string" ? s.summary.slice(0, 4000) : "", provider: s.provider === "google-news" || s.provider === "firecrawl" ? s.provider : "perplexity" }] : [];
  });
  return { week: typeof report.week === "string" ? report.week : null, searchQueries, semrushKeywords, semrushQuestions, googleBusiness, demandSources: localDemandSources(demand) };
}

/** Phrases worth checking for fresh news, strongest buyer intent first. */
export function discoveryPhrases(signals: GrowthSignals, max = 3): string[] {
  return [...new Set([...signals.searchQueries, ...signals.semrushQuestions, ...signals.semrushKeywords])].slice(0, max);
}
