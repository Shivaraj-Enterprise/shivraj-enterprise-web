import { expect, it } from "bun:test";
import { autocompleteRequestBody, parseAutocompleteSuggestions } from "./autocomplete.ts";

it("uses one Google session and biases suggestions to the service region", () => {
  const body = autocompleteRequestBody("Sarigam GIDC", "6e3b9862-e2a5-4a24-a85f-e3c4a0a6f842");
  expect(body.sessionToken).toBe("6e3b9862-e2a5-4a24-a85f-e3c4a0a6f842");
  expect(body.includedRegionCodes).toEqual(["in"]);
  expect(body.locationBias.circle.radius).toBe(50000);
  expect(body.includeQueryPredictions).toBe(false);
});

it("returns at most five unique, usable place addresses", () => {
  const rows = Array.from({ length: 7 }, (_, index) => ({
    placePrediction: { placeId: `place-${index}`, text: { text: `Address ${index}, Gujarat` } },
  }));
  rows[1] = rows[0];
  const suggestions = parseAutocompleteSuggestions({ suggestions: rows });
  expect(suggestions).toHaveLength(5);
  expect(suggestions[0]).toEqual({ placeId: "place-0", text: "Address 0, Gujarat" });
});

it("ignores query predictions and malformed provider rows", () => {
  expect(parseAutocompleteSuggestions({
    suggestions: [
      { queryPrediction: { text: { text: "Vapi" } } },
      { placePrediction: { placeId: "valid", text: { text: "Vapi GIDC, Gujarat" } } },
      { placePrediction: { placeId: "missing-text" } },
    ],
  })).toEqual([{ placeId: "valid", text: "Vapi GIDC, Gujarat" }]);
  expect(parseAutocompleteSuggestions(null)).toEqual([]);
});
