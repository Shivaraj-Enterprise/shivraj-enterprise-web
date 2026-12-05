// LinkedIn caption in the blog's "💼 Professional" share style (mirrors src/lib/shareSummary.ts,
// which cannot be imported here). Pure and deterministic so every Monday post reads the same way.
const BRAND_TAGS = ["ShivrajEnterprise", "ManpowerSupply", "VapiGIDC"];
const CALCULATOR = "https://shivraj-enterprise.lovable.app/labour-cost-calculator";
const TOPICS: [RegExp, string][] = [
  [/gst|tds|tax|cost|wage|salary|rate|price/i, "💰"],
  [/security|guard/i, "🛡️"],
  [/housekeep|facility|clean/i, "🏭"],
  [/complian|epf|esi|labour law|statutory|checklist|hr/i, "⚖️"],
];

const toHashtag = (tag: string) => tag.replace(/&/g, " and ").split(/[^A-Za-z0-9]+/).filter(Boolean)
  .map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("");

export const readMinutes = (html: string) =>
  Math.max(1, Math.round(html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length / 200));

export type CaptionInput = { title: string; url: string; excerpt?: string | null; tags?: string[]; questions?: string[] | null; readMinutes?: number };

export function professionalCaption({ title, url, excerpt, tags = [], questions, readMinutes: mins }: CaptionInput): string {
  const emoji = TOPICS.find(([re]) => re.test(title))?.[1] ?? "🚀";
  const qs = (questions ?? []).filter(Boolean).slice(0, 3);
  const hashtags = [...new Set([...tags.map(toHashtag), ...BRAND_TAGS].filter(Boolean))].slice(0, 6);
  return [
    `${emoji} ${title}`,
    excerpt ? `\n${excerpt}` : "",
    qs.length ? `\n❓ What you'll find answered:\n${qs.map((q) => `✅ ${q}`).join("\n")}` : "",
    `\n👷 Who it's for: factory owners, HR & purchase teams in Vapi GIDC`,
    mins ? `⏱️ ${mins}-min read` : "",
    `\n👉 Read the full guide: ${url}`,
    `📊 Estimate your monthly labour cost: ${CALCULATOR}`,
    `\n${hashtags.map((h) => `#${h}`).join(" ")}`,
  ].filter(Boolean).join("\n").slice(0, 2900);
}

// LinkedIn's newer Posts API treats these characters as formatting unless escaped; hashtags stay as typed.
export const escapeCommentary = (text: string) => text.replace(/[\\|{}@[\]()<>*_~]/g, (c) => `\\${c}`);
