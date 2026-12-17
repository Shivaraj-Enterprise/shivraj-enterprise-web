export const MIN_ADDRESS_QUERY_LENGTH = 3;
export const ADDRESS_SUGGESTION_DEBOUNCE_MS = 300;

export interface AddressSuggestion {
  placeId: string;
  text: string;
}

export const shouldSearchAddresses = (value: unknown): boolean =>
  typeof value === "string" && value.trim().length >= MIN_ADDRESS_QUERY_LENGTH;

/** Google uses this UUID to group one typing interaction; selection retires it in the field. */
export function createAddressSessionToken(): string {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (digit) =>
    (Number(digit) ^ (Math.floor(Math.random() * 256) >> (Number(digit) / 2))).toString(16),
  );
}

export function readAddressSuggestions(data: unknown): AddressSuggestion[] {
  const suggestions = (data as { suggestions?: unknown[] })?.suggestions;
  if (!Array.isArray(suggestions)) return [];
  return suggestions.flatMap((suggestion) => {
    const candidate = suggestion as { placeId?: unknown; text?: unknown };
    return typeof candidate?.placeId === "string" && typeof candidate?.text === "string" && candidate.placeId && candidate.text
      ? [{ placeId: candidate.placeId, text: candidate.text }]
      : [];
  }).slice(0, 5);
}
