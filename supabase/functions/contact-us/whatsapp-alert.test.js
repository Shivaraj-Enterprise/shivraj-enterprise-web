import { expect, it } from "bun:test";
import { sendOwnerWhatsAppAlert, TEMPLATE_NAME, TEMPLATE_BODY, OWNER_NUMBER } from "./whatsapp-alert.ts";

const enquiry = { id: "saved-enquiry-123", name: "Test buyer", phone: "919000000000", inquiryType: "Quote Request" };
async function withProvider(responses, run) {
  const oldFetch = globalThis.fetch;
  const oldDeno = globalThis.Deno;
  const requests = [];
  globalThis.Deno = { env: { get: () => "test-key" } };
  globalThis.fetch = async (url, options) => {
    requests.push({ url, ...options });
    const response = responses.shift();
    if (response instanceof Error) throw response;
    return new Response(JSON.stringify(response), { status: 200 });
  };
  try { await run(requests); }
  finally { globalThis.fetch = oldFetch; globalThis.Deno = oldDeno; }
}
const sender = { display_phone_number: "+91 90000 00001" };
const approved = { data: [{ name: TEMPLATE_NAME, status: "APPROVED", language: "en_US", components: [{ type: "BODY", text: TEMPLATE_BODY }] }] };

it("keeps automatic sends off by default, with no provider calls or cost", async () => {
  await withProvider([], async requests => {
    expect(await sendOwnerWhatsAppAlert(enquiry)).toEqual({ status: "disabled" });
    expect(requests).toHaveLength(0);
  });
});
it("does not send from the currently connected test number", async () => {
  await withProvider([{ display_phone_number: "+1 555-853-3669" }], async requests => {
    expect((await sendOwnerWhatsAppAlert(enquiry, true)).status).toBe("not_ready");
    expect(requests).toHaveLength(1);
  });
});
it("does not send without the exact approved template", async () => {
  await withProvider([sender, { data: [] }], async requests => {
    expect((await sendOwnerWhatsAppAlert(enquiry, true)).status).toBe("not_ready");
    expect(requests.every(request => !request.method)).toBe(true);
  });
});
it("sends a template only to the owner, never the visitor, and reports acceptance only", async () => {
  await withProvider([sender, approved, { messages: [{ id: "provider-message" }] }], async requests => {
    expect((await sendOwnerWhatsAppAlert(enquiry, true)).status).toBe("accepted");
    const body = JSON.parse(requests[2].body);
    expect(body.to).toBe(OWNER_NUMBER);
    expect(body.type).toBe("template");
    expect(body.template.components[0].parameters.map(p => p.text)).toEqual(Object.values(enquiry).slice(1).concat(enquiry.id));
  });
});
it("does not retry ambiguous sends or throw into the saved enquiry flow", async () => {
  await withProvider([sender, approved, new Error("timeout")], async requests => {
    expect((await sendOwnerWhatsAppAlert(enquiry, true)).status).toBe("unknown");
    expect(requests).toHaveLength(3);
  });
});