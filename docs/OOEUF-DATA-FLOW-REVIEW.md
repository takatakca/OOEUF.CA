# OOEUF — data-flow review for legal approval (internal, not customer policy)

Reviewed against the candidate following `ef3c47d1` on 2026-12-13. These are source-level observations, not a certification of the deployed site or legal advice.

| Area | Evidence in candidate | Approval / verification still required |
| --- | --- | --- |
| Customer identity | `src/lib/customer/repositories.ts`: adapters return unavailable, `backendEnabled=false`, TAKATAK is described as identity authority. The acquisition popup hook already suppresses the popup. | Confirm actual identity operator, scoped tenant access, retention and exercise of customer rights. Older comments in customer types refer to Supabase/Prisma; reconcile with the current repository contract, do not treat them as deployed infrastructure. |
| Marketing | `src/lib/marketing-consent.ts`: persistence disabled; account toggles disabled. Newsletter placeholder no longer requests an email or marketing opt-in without a connected service. | Approve collection, evidence of consent, withdrawal, destinations and retention before enabling any subscription. |
| Recovery | Forgot-password now shows unavailable while account adapters are disabled; no email field or recovery request in that branch. | Confirm real provider and tested recovery flow before enabling. |
| Callback | No callback provider connected; placeholder now displays the matching location's configured phone without asking for name, phone or free text. | Confirm a secure provider and purpose/retention before collecting callback information. |
| Local browser data | `src/context/ppp-store.tsx` persists language, locations, cart, search history, support selection, favourites and saved delivery addresses in browser localStorage; search history has a clear method and saved addresses have a removal method. | Review shared-device risks, retention/expiry, removal UI, cookies and actual storage at runtime. Do not claim no personal data is stored. |
| Analytics | `src/lib/analytics.ts`: local semantic events, debug console only in DEV, no destination wired in this module. | Audit other scripts/providers and actual deployed network traffic; do not infer that all analytics are absent. |
| Checkout/payment/delivery | Existing order and integration tests are CI proofs only. | Establish actual controller, providers, data categories, purposes, transfers, access, retention, deletion/return policies, and contact details with Matt and the reviewer. |

No policy or consumer terms drafted or approved here. Do not publish `/terms` or `/privacy` until the approved FR/EN text and actual operational facts are available. Skip restaurant agreements are not consumer terms.

No network request, signup, recovery, callback, order or payment is required for the added offline render tests.

## 2026-12-13 — browser-local delivery address minimization

The checkout candidate no longer automatically saves the entered address or driver instructions when a payment URL is received. Previously retained addresses remain available for explicit selection in delivery checkout and individual removal both there and in the signed-out account page (no member account needed); the list is no longer limited to three. No new save control is enabled pending owner-approved retention policy. The deletion action calls the existing browser-local store removal method; it is not a server-side data-erasure or order-cancellation operation. Existing data is not bulk-deleted by this change. Verify persistence across reloads in a real browser before release, including storage unavailable or shared-device cases.

The address search candidate contains Photon/Komoot queries, Nominatim reverse geocoding, and a Google Maps iframe. These flows still require owner review of data transfers and user-facing disclosure; no network call to those services was made in these tests.


## 2026-12-13 update — explicit user actions for address lookup and maps

- **Photon/Komoot autocomplete:** typing no longer triggers a network request. The browser calls `searchAddresses` only after the customer clicks “Find address suggestions”; the UI explains that the typed text is sent to Photon/Komoot (OpenStreetMap). Manual address entry remains available.
- **Nominatim reverse geocoding:** still requires the customer to click “Use my location” and grant browser geolocation. The UI now explains that device coordinates are sent to OpenStreetMap/Nominatim for reverse lookup.
- **Google Maps:** the iframe no longer loads automatically when an address becomes complete. It is mounted only after the customer clicks “Show map with Google Maps”; the UI explains that the address is sent to Google Maps. The iframe now uses `referrerPolicy="no-referrer"`.
- These are source-level controls only. No geocoder, geolocation, map iframe, order, payment or external request was activated during the review. Provider terms, processing roles, data transfers and final privacy disclosures still require owner/legal review.
