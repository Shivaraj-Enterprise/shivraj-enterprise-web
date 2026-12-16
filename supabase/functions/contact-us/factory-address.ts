// Factory address typed by the visitor. It is never sent to a paid lookup: the owner gets a free Google directions link instead.
export const MAX_FACTORY_ADDRESS = 200;
const OFFICE = "Shivraj Enterprise, Chharwada, Vapi, Gujarat 396191";

/** Trimmed single-line address, or "" when none applies. Job applicants have no factory. */
export function cleanFactoryAddress(raw: unknown, inquiryType: string): string {
  if (typeof raw !== "string" || inquiryType === "job") return "";
  return raw.replace(/\s+/g, " ").trim();
}

/** The saved enquiry text, so the address reaches the admin list, exports and reports without a separate field. */
export const withFactoryAddress = (message: string, address: string) =>
  address ? `${message}\n\nFactory address: ${address}` : message;

/** Free link that opens Google Maps directions from the office to the typed address. */
export const routeFromOffice = (address: string) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(OFFICE)}&destination=${encodeURIComponent(address)}`;
