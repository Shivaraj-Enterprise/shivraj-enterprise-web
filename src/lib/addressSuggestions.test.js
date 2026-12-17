import { expect, it } from "bun:test";
import { createAddressSessionToken, readAddressSuggestions, shouldSearchAddresses } from "./addressSuggestions.ts";

it("does not request suggestions before three non-space characters", () => {
  expect(shouldSearchAddresses(" Va")).toBe(false);
  expect(shouldSearchAddresses(" Vapi")).toBe(true);
  expect(shouldSearchAddresses(undefined)).toBe(false);
});

it("creates separate Google sessions for separate address interactions", () => {
  const first = createAddressSessionToken();
  const second = createAddressSessionToken();
  expect(first).toMatch(/^[0-9a-f-]{36}$/);
  expect(second).not.toBe(first);
});

it("accepts only bounded place suggestions from the backend", () => {
  expect(readAddressSuggestions({ suggestions: [
    { placeId: "one", text: "Plot 1, Vapi GIDC" },
    { placeId: "", text: "Ignore me" },
    { placeId: "two" },
  ] })).toEqual([{ placeId: "one", text: "Plot 1, Vapi GIDC" }]);
  expect(readAddressSuggestions(null)).toEqual([]);
});
