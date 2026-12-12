// Sending stays off until the owner approves charges and a production sender/template is ready.
export const WHATSAPP_OWNER_ALERTS_ENABLED = false;
export const OWNER_NUMBER = "919998498311";
export const TEMPLATE_NAME = "shivraj_owner_enquiry_v1";
export const TEMPLATE_BODY = "A new website enquiry has been saved for Shivraj Enterprise. Customer: {{1}}. Contact number: {{2}}. Enquiry type: {{3}}. Reference: {{4}}. Please sign in to your website admin area to review the full enquiry and follow up with the customer.";

type Enquiry = { id: string; name: string; phone: string; inquiryType: string };
type Result = { status: "disabled" | "not_ready" | "accepted" | "failed" | "unknown" };
const BASE = "https://connector-gateway.lovable.dev/whatsapp";
const text = (value: string) => value.replace(/\s+/g, " ").trim().slice(0, 100);

export async function sendOwnerWhatsAppAlert(
  enquiry: Enquiry,
  enabled: boolean = WHATSAPP_OWNER_ALERTS_ENABLED,
): Promise<Result> {
  if (!enabled) return { status: "disabled" };
  const key = Deno.env.get("WHATSAPP_API_KEY");
  const auth = Deno.env.get("LOVABLE_API_KEY");
  if (!key || !auth) return { status: "not_ready" };
  const headers = { Authorization: `Bearer ${auth}`, "X-Connection-Api-Key": key, "Content-Type": "application/json" };
  let sending = false;
  try {
    const request = async (path: string, options: RequestInit = {}) => {
      const response = await fetch(`${BASE}${path}`, { ...options, headers, signal: AbortSignal.timeout(8000) });
      if (!response.ok) {
        console.error(`WhatsApp provider rejected [${response.status}]: ${await response.text()}`);
        throw new Error("Provider rejected request");
      }
      return response.json();
    };
    const sender = await request("/phone_number?fields=display_phone_number");
    const number = String(sender.display_phone_number ?? "").replace(/\D/g, "");
    if (!number || number === "15558533669") return { status: "not_ready" };
    const templates = await request(`/message_templates?name=${TEMPLATE_NAME}&limit=100`);
    const template = templates.data?.find((item: any) =>
      item.name === TEMPLATE_NAME && item.status === "APPROVED" && item.language === "en_US" &&
      item.components?.length === 1 && item.components[0].type === "BODY" && item.components[0].text === TEMPLATE_BODY);
    if (!template) return { status: "not_ready" };
    sending = true;
    const result = await request("/messages", {
      method: "POST",
      body: JSON.stringify({ messaging_product: "whatsapp", to: OWNER_NUMBER, type: "template",
        template: { name: TEMPLATE_NAME, language: { code: "en_US" }, components: [{ type: "body",
          parameters: [enquiry.name, enquiry.phone, enquiry.inquiryType, enquiry.id].map(value => ({ type: "text", text: text(value) })) }] } }),
    });
    return { status: result.messages?.[0]?.id ? "accepted" : "unknown" };
  } catch {
    // Never retry a potentially accepted send; acceptance is not proof of delivery.
    return { status: sending ? "unknown" : "failed" };
  }
}