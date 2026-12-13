import { describe, expect, it } from "bun:test";
import { shouldOfferReview } from "./reviewEligibility";

describe("optional client reviews", () => {
  for (const type of ["service", "quote", "other"]) {
    it(`offers an optional review for a successful ${type} enquiry`, () => {
      expect(shouldOfferReview(type)).toBe(true);
    });
  }
  it("does not solicit reviews from job applicants", () => {
    expect(shouldOfferReview("job")).toBe(false);
  });
  it("does not offer reviews for unknown enquiry types", () => {
    expect(shouldOfferReview("unknown")).toBe(false);
  });
});