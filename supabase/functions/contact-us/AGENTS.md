# Owner WhatsApp alerts
- Keep WhatsApp alerts disabled until the owner permits possible Meta charges and a production sender plus the exact approved template are available; this respects the free-only preference.
- Send only to the fixed owner recipient after saving the enquiry; never use a visitor field as the destination, retry ambiguous sends, or treat provider acceptance as delivery.
- Keep the WhatsApp helper local to contact-us and independent of existing email alerts, so WhatsApp failures never lose enquiries.

# Factory address
- The visitor's factory address is appended to the saved message and the owner email gets a keyless Google directions link.
- Address suggestions use only Places Autocomplete through `factory-address-autocomplete`, after 3 characters with a 300 ms debounce and one UUID per interaction; selection fills the text directly, so no Details, Geocoding or Routes call runs. The owner selected public suggestions and accepted possible Google charges on 2026-12-17; distance estimates remain excluded.
