# OOEUF mobile return and legal-page drafts

Status: **working drafts only — not approved, not a release, not a legal notice**.

## Exact candidate files

- `public/app-return.html` — draft for the already documented `appReturnUrls()` paths:
  - success: `/app-return.html?order=<id>&paid=1`
  - failure: `/app-return.html?order=<id>&payment=failed`
  - cancel: `/app-return.html?order=<id>&payment=cancelled`
  - deep link documented in `src/lib/mobile/mobile-api.server.ts`: `montrealhub://order/<id>`.
  The draft validates the order ID against the server's `ord_[A-Za-z0-9_-]{5,80}` format, exposes a manual app-open link only for a valid ID, does not auto-launch the app, and explicitly says that `paid=1` is not payment proof. It never displays a paid/confirmed state. Server-confirmed order status remains authoritative.
- `public/privacy.html` — bilingual review skeleton, noindex, with explicit placeholders for the legal entity, privacy contact, actual data inventory/purposes, geolocation/address lookup and map providers, payment/marketplace processors, transfers, retention, safeguards, rights and effective date. It makes no compliance claims and is explicitly not a privacy policy.
- `public/data-deletion.html` — bilingual review skeleton, noindex, no submission form or invented contact. It makes no deletion promise; owner/legal review must define verification, system inventory, retention exceptions, backup lifecycle and response process.

## Test evidence

`src/lib/mobile/__tests__/app-return-draft.test.ts` checks all three URL variants, the documented deep-link scheme, order-ID validation, noindex and the no-payment-proof wording. The 2026-12-14 hardening also verifies that the app link is revealed only after validation, the order id is encoded and rendered via `textContent`, no automatic navigation/window open occurs, cancellation/failure take precedence over an untrusted `paid=1` flag, the return page performs no fetch/XHR/form/resource load, and both legal drafts remain noindex with no form/input/script/mailto/tel/external URL. Exact code-head CI run 49235553215 on `ef08450eff70e938e44a8dfda13f2261de7f9086` passed 2/2 jobs. These are repository tests; they do not prove a native app installation, Clover callback, payment, or production route.

## Catalogue reconciliation — no source mutation

- Drive [Catalogue produits maître v3.md](https://docs.google.com/document/d/1ge1qSMsteDoOkhwZL5BKeH34U7-dCFww/edit), v3 dated 2026-10-23, says 198 product sheets. Its 19 category totals sum to 198. The v3 text includes 3 Chef's Bowls online at +40%, pickup at poster price, delivery marketplace +20%, and TRIO/COMBO options +$5/+7.
- Newer owner instructions in [takatak-v1/docs/INSTRUCTIONS-MATT.md](https://github.com/takatakca/takatak-v1/blob/main/docs/INSTRUCTIONS-MATT.md), blob SHA `b025ea1c479cfb1a3f450ec84a701a7a5684d9f6`, dated 2026-12-10, say 198 master references, 195 online with the 3 Chef's Bowls excluded as marketing, pickup +15%, delivery +20%, and identical menu across franchise sites. This newer instruction conflicts with the October v3 pricing/online-bowl rule and supersedes it for the stated 2026-12-10 instruction set.
- No primary source retrieved in this pass substantiates a 199-item approved master. The 199 figure remains unexplained; do not assume it is a duplicate or infer that it is simply the retired CLEAN WATER line.
- The current OOEUF candidate's `src/data/catalog.generated.ts` has 175 generated records / 17 categories (blob SHA `39d27278485e7d2099b997f9a5dccfdd90b7c159`), sourced from the Po Poulet NDG published ordering menu, not the master-v3 sheets. `src/data/menu.ts` describes 175 published NDG items. `src/config/brands.ts` maps 12 O'oeuf site rail IDs (6 burgers + 6 hot-dog/poutine items); `src/lib/hub-menu.ts` filters the shared catalogue to the brand's explicitly mapped Clover IDs. The project `docs/DECISIONS.md` says 12-item OOEUF menu. This is a further scope conflict with the newer franchise-wide 195-online instruction and must be resolved before any catalogue code/data change.
- Therefore: do not mutate prices, item counts, bowl inclusion, checkout availability, SEO menu schema, Clover mappings, or public menu based on these competing sources. The safe next step is a single owner-approved row-level reconciliation: 198 master rows; 3 bowl rows; approved 195 online set; identify any 199th legacy row and its status; then compare each approved online row to Clover ID, name, price, options and location. No merchant API or live inventory was called.

## Release gates

Owner approval of the menu scope and row-level master reconciliation; qualified privacy/legal approval of both legal pages and a functioning request contact; mobile owner approval of the shared app contract and custom scheme; isolated test of return success/failure/cancel; exact-head CI; separate release authorization. This branch is not merged or deployed.
