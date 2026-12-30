export const NATURALNESS_THRESHOLD = 85;
export const SEO_THRESHOLD = 80;
export const MAX_REWRITES = 2;

export const NATURAL_WRITING_RULES = `Write clear, practical English for a factory owner or HR manager, not promotional AI prose.
Open with the actual buyer problem or verified news, never "in today's fast-paced landscape".
Use short, common words and simple verbs like "is" and "are" instead of "serves as" or "stands as".
Never use long dashes (em dashes). Use a comma or a period instead.
Do not group points in threes out of habit; if there are two points, give two.
Do not write "it's not X, it's Y" or "not just X, but Y"; state directly what it is.
Avoid trailing phrases like "highlighting the significance" or "reflecting the culture".
Skip empty words: crucial, seamless, vibrant, game-changing, delve, tapestry, pivotal, landscape, unlock the potential, a testament to, in conclusion.
Mix short and long sentences naturally. Use useful headings and short paragraphs.
Avoid repeating the introduction in every section or adding filler to meet a word count.
Use industrial examples only when relevant; label hypothetical examples explicitly.
Never invent client stories, quotations, site visits, experience, company licences, prices or legal claims.
If something is uncertain or pending final notification, state that once in plain words.
Do not pretend a person wrote this, insert deliberate mistakes, or claim to defeat AI detectors.
Keep news geography, factual evidence, citations and existing HTML/SEO requirements intact.`;

export interface EditorialReview {
  score: number;
  revision_notes: string[];
  unsupported_claims: string[];
}

// Narrow formatting cleanup only: preserve ZWJ/ZWNJ used by Indian scripts.
export const cleanEditorialText = (text: string) => text.replace(/[\u200B\uFEFF]/g, "");

export function editorialPasses(seoScore: number, review: EditorialReview): boolean {
  return seoScore >= SEO_THRESHOLD && Number.isInteger(review.score) &&
    review.score >= NATURALNESS_THRESHOLD && review.score <= 100 && review.unsupported_claims.length === 0;
}

export class EditorialQualityError extends Error {
  constructor(public report: unknown) {
    super("Draft did not pass editorial and SEO review after two revisions; nothing was published or replaced.");
  }
}

/** Both automatic publication and manual replacement must use this gate. */
export async function runEditorialLoop<T>(callbacks: {
  write: (previous?: T, feedback?: string) => Promise<T>;
  seo: (draft: T) => { score: number; report: { checks: Array<{ pass: boolean; label: string; detail: string }> } };
  review: (draft: T) => Promise<EditorialReview>;
}) {
  let previous: T | undefined;
  let feedback = "";
  const history: Array<{ attempt: number; score: number; editorial: EditorialReview }> = [];
  for (let attempt = 0; attempt <= MAX_REWRITES; attempt++) {
    const article = await callbacks.write(previous, feedback);
    const { score, report } = callbacks.seo(article);
    const editorial = await callbacks.review(article);
    history.push({ attempt, score, editorial });
    const audit = { ...report, editorial: { ...editorial, threshold: NATURALNESS_THRESHOLD,
      score_kind: "editorial_quality_not_authorship_detection", passed: editorialPasses(score, editorial) }, rewrite_history: history };
    if (editorialPasses(score, editorial)) return { article, score, report: audit };
    if (attempt === MAX_REWRITES) throw new EditorialQualityError(audit);
    previous = article;
    feedback = ["Revise the previous draft using these editorial and SEO notes. Preserve verified evidence and links.",
      ...editorial.revision_notes, ...editorial.unsupported_claims.map(note => `Remove or substantiate: ${note}`),
      ...report.checks.filter(check => !check.pass).map(check => `${check.label}: ${check.detail}`)].join("\n");
  }
  throw new Error("Editorial loop exhausted");
}