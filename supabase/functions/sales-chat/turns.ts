// Visitors may only send their own messages. Earlier assistant replies are kept
// only when they carry the signature this function issued for that exact text.
export type Turn = { role: "user" | "assistant"; content: string };

export async function signReply(content: string, key: string): Promise<string> {
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", k, enc.encode(`sales-chat:v1:${content}`));
  return [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function verifiedTurns(raw: unknown, key: string): Promise<Turn[]> {
  if (!Array.isArray(raw)) return [];
  const out: Turn[] = [];
  for (const m of raw.slice(-30)) {
    if (!m || typeof m.content !== "string") continue;
    if (m.role === "user") out.push({ role: "user", content: m.content.slice(0, 4000) });
    else if (m.role === "assistant" && typeof m.sig === "string" && m.sig === await signReply(m.content, key)) {
      out.push({ role: "assistant", content: m.content.slice(0, 4000) });
    }
  }
  return out;
}
