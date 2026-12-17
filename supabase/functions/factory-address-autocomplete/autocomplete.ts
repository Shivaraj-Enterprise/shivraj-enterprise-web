export interface AddressSuggestion {
  placeId: string;
  text: string;
}

/** One bounded autocomplete request, biased towards the company's service region. */
export function autocompleteRequestBody(input: string, sessionToken: string) {
  return {
    input,
    sessionToken,
    languageCode: "en",
    regionCode: "IN",
    includedRegionCodes: ["in"],
    includeQueryPredictions: false,
    locationBias: {
      circle: {
        center: { latitude: 20.385599, longitude: 72.9276453 },
        radius: 50000,
      },
    },
  };
}

/** Keep only place predictions with a usable address label; never return provider metadata. */
export function parseAutocompleteSuggestions(body: unknown): AddressSuggestion[] {
  const rows = (body as { suggestions?: unknown[] })?.suggestions;
  if (!Array.isArray(rows)) return [];
  const seen = new Set<string>();
  const suggestions: AddressSuggestion[] = [];
  for (const row of rows) {
    const prediction = (row as { placePrediction?: { placeId?: unknown; text?: { text?: unknown } } })?.placePrediction;
    const placeId = typeof prediction?.placeId === "string" ? prediction.placeId.trim() : "";
    const text = typeof prediction?.text?.text === "string" ? prediction.text.text.replace(/\s+/g, " ").trim() : "";
    if (!placeId || !text || seen.has(placeId)) continue;
    seen.add(placeId);
    suggestions.push({ placeId, text });
    if (suggestions.length === 5) break;
  }
  return suggestions;
}
