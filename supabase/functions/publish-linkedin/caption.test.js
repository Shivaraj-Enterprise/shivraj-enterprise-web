import { expect, it } from "bun:test";
import { escapeCommentary, professionalCaption } from "./caption.ts";

it("writes the LinkedIn post in the blog's Professional style with emojis, questions, link and hashtags", () => {
  const text = professionalCaption({
    title: "ESI Wage Ceiling Rules 2026", url: "https://shivraj-enterprise.lovable.app/blog/esi",
    excerpt: "What plant heads must check.", tags: ["Labour Compliance"], questions: ["Who is covered?", "What is the limit?", "When to pay?", "Extra?"], readMinutes: 4,
  });
  expect(text).toBe([
    "💰 ESI Wage Ceiling Rules 2026", "", "What plant heads must check.", "",
    "❓ What you'll find answered:", "✅ Who is covered?", "✅ What is the limit?", "✅ When to pay?", "",
    "👷 Who it's for: factory owners, HR & purchase teams in Vapi GIDC", "⏱️ 4-min read", "",
    "👉 Read the full guide: https://shivraj-enterprise.lovable.app/blog/esi",
    "📊 Estimate your monthly labour cost: https://shivraj-enterprise.lovable.app/labour-cost-calculator", "",
    "#LabourCompliance #ShivrajEnterprise #ManpowerSupply #VapiGIDC",
  ].join("\n"));
});

it("escapes brackets for carousel posts but keeps hashtags and emojis", () => {
  expect(escapeCommentary("✅ PF (EPF) #VapiGIDC")).toBe("✅ PF \\(EPF\\) #VapiGIDC");
});
