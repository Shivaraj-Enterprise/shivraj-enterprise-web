# Contact feature
- Keep submission types and the client submission helper in this directory, so the feature does not need single-file top-level model/service folders.
- Review prompts follow successful non-job enquiries only and invite optional feedback from existing clients, so reviews never affect enquiry handling.
- The service zone map loads Google Maps with the browser key and falls back to the office embed on any load or key failure; area pins come from the input-free `service-zones` function, which geocodes the fixed enquiry areas and caches them in private storage for 25 days, so pins never exceed Google's 30-day retention and visitors cannot trigger paid lookups. Area names stay equal to `ENQUIRY_AREAS` (tested).
- Factory address suggestions are an app-owned accessible dropdown backed by Places Autocomplete only; ignore stale responses, retire each Google session on selection, and leave typed-address submission usable when suggestions fail.
