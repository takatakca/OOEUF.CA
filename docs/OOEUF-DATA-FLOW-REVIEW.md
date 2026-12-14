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
