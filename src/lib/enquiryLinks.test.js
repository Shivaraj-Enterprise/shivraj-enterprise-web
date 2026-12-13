import { describe, expect, it } from "bun:test";
import { REVIEW_URL, REVIEW_SHARE_URL, REVIEW_PATH, reviewRequest, quoteEnquiry, serviceEnquiry, whatsappEnquiry } from "./enquiryLinks";

describe("industrial enquiry context", () => {
  it("preserves the exact service and location in WhatsApp", () => {
    const url = new URL(whatsappEnquiry(serviceEnquiry("Machine Operators", "Sarigam GIDC")));
    expect(url.pathname).toBe("/919998498311");
    expect(url.searchParams.get("text")).toContain("Machine Operators in Sarigam GIDC");
  });
  it("carries the enquiry into the existing quote form", () => {
    const url = new URL(quoteEnquiry("Industrial housekeeping & 20 workers"), "https://shivraj-enterprise.lovable.app");
    expect(url.searchParams.get("inquiry")).toBe("quote");
    expect(url.searchParams.get("message")).toBe("Industrial housekeeping & 20 workers");
  });
  it("requests reviews for the managed company listing", () => {
    expect(new URL(REVIEW_URL).searchParams.get("placeid")).toBe("ChIJxWwqylXP4DsRZgmbPfacN6M");
  });
  it("shares the published short review link", () => {
    expect(REVIEW_SHARE_URL).toBe("https://shivraj-enterprise.lovable.app/review");
    expect(new URL(REVIEW_SHARE_URL).pathname).toBe(REVIEW_PATH);
    expect(reviewRequest).toContain(REVIEW_SHARE_URL);
  });
});