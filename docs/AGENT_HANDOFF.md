# Agent handoff

## 2026-12-09 evening — Claude (Taktak): PPP imagery removed, pages checked

Merged the ChatGPT doc commits (deb33d8…0e282a5) into the branch without rewriting history.

Done and verified locally (tsc 0 errors, eslint 0 errors, vitest 289 passed / 14 skipped, vite build OK; pages / /menu /offers /rewards /order /contact /about return 200 on the dev server; rendered text of the home page has no PPP, pizza, rotisserie, Montréal-Nord or Sainte-Catherine):
- The 12 legacy PPP stock images in `src/assets` were overwritten with a neutral "PHOTO À VENIR" placeholder (same file names so imports keep working). No food photo is shown from them.
- Clover photos: 312 files of non-O’oeuf items deleted from `public/menu/clover`; only the 12 v3 O’oeuf item photos remain (their provenance as owner-approved O’oeuf photography is NOT verified — Matt must confirm). `photos.generated.ts` lists those 12.
- PPP sample social posts are no longer served (`getSocialPosts` returns []); the home band hides itself when there is nothing. Story band no longer tells the PPP Montréal-Nord history.
- Icons: `public/icons/ooeuf-512.png`, `public/favicon.png` generated from the typographic mark (not an official logo).

Not changed, needs Matt: official logo; real O’oeuf photos; Clover v3 items/prices approval (the Clover inventory snapshot of 2026-10-29 still lists 178 items; the site shows only the 12 v3 items); social links, Google rating, Skip/Birdeye URLs; Hochelaga kitchen entry in `brands.ts` with postal code H1W 2E6 vs H1W 3E4 (left as is, flagged); Coolify deploy, /healthz commit check and a controlled order path.

CI: GitHub Actions run 48447702987 on PR head dd7c31b completed SUCCESS (checked 2026-12-10 via the REST API). Not verified: any live site, production secrets/database, payments, Clover writes, Coolify deploy.


## 2026-12-09 13:28 EST — audit continuation

Branch `clone/pppmtl-structure`; PR #2 head at audit start: `b159a5a31f1430a82f706818365979ce4d9d1ba2`. PR remains draft/open and unmerged.

Verified in this pass:
- Canonical docs read: `AGENTS.md`, `WORKLOG.md`, `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`.
- GitHub Actions run `47692055757` for PR head completed SUCCESS: both jobs (Typecheck/lint/tests/server build; PostgreSQL schema/tenant isolation) and all listed steps completed successfully.
- FR/EN dictionaries exist. Menu data uses generated catalogue and imports legacy PPP imagery (e.g. food-pizza, food-chicken, food-poutine, menu-rotisserie); owner task queue says these are not acceptable official O'oeuf photos.
- Clover server integration exists, but production readiness requires merchant credentials, PostgreSQL durable store and Clover REST token; config is server-only. No Clover write or live payment was performed.
- DoorDash, Uber Eats and Skip modules are storefront-link adapters only; direct marketplace order/menu sync is explicitly delegated to Food Hub and is not certified.
- Official live site search result for https://ooeuf.ca was crawled recently, but public content contains broad mixed-brand dishes and conflicting location data; this is not a live order proof or a deployment SHA proof.
- Drive folder Ooeuf contains Skip tablet and photography agreements, restaurant agreement, terms and CAML appendix. The December 5 Clover add-items spreadsheet contains 11 legacy O'oeuf price rows and 12 Nutrition Shake rows, explicitly sourced from an older WooCommerce menu; these are not approved current master-menu v3 prices.
- Competitor Allô mon Coco publicly offers online takeout/delivery, kids menu, nutrition/allergen information, gift cards and store locator.

Still blocked / not certified:
1. Matt's official logo and genuine O'oeuf photo assets; existing PPP stock imagery must be replaced before launch.
2. Clover menu items and current v3 prices require Matt's creation/approval. Old WooCommerce sheet must not be treated as approved price master.
3. Owner confirmation needed for social accounts, Google rating, Skip/Birdeye links, and Hochelaga postal code discrepancy (H1W 2E6 vs H1W 3E4).
4. Coolify production deployment and PostgreSQL production configuration are not verified; /healthz expected commit and real server-side order path not tested.
5. Real checkout/payment, marketplace storefront availability, and end-to-end kitchen/courier flow remain unverified.
6. PR #2 is still draft. No merge or deployment performed.

Next exact action: continue on this branch, do not restart. Obtain the owner-provided brand/photo assets and approved Clover v3 item list; inspect the PR's TASK_QUEUE and full menu/location data; resolve inaccurate mixed-brand content and location conflicts; then stage-test database/order/webhook paths. Only after prerequisites pass should Coolify deployment be attempted and /healthz plus a controlled non-customer order path be verified.

No payment, external merchant write, customer message, or live order was initiated in this pass.


## 2026-12-09 17:04 EST — CI follow-up and data audit

- Re-read current handoff, worklog, task queue and project status before continuing. Drive journal from 13:28/13:32 was read; no owner asset or Clover approval has been added there.
- Run 48374905232 is now COMPLETED SUCCESS. Both jobs passed: quality (Nitro build, TypeScript, ESLint, Vitest) and PostgreSQL schema/tenant isolation (migration checks, isolated PostgreSQL migrations, restricted role, tenant isolation, atomic payments, worker leases, durable orders/courier dispatch). This run is for documentation-updated PR head `ac29de491e083cf96dcf10573564df8817242ef7`; it does not test production secrets, production database, Clover merchant writes, real charges or Coolify deployment.
- PR #2 remains draft/open/unmerged; current head at check `ac29de491e083cf96dcf10573564df8817242ef7`.

### Concrete data findings (read-only)
- Clover inventory snapshot `src/data/clover/inventory.snapshot.json` is dated `2026-10-29T10:43:18.540Z` and contains 178 items / 18 categories. It is not a fresh production pull as of Dec 9.
- Generated photo manifest contains 168 Clover item IDs; this proves files are present in the repository but not that the images are owner-approved original O'oeuf photography. `src/data/clover/overlay.ts` falls back to item.image when no Clover photo exists.
- `src/data/catalog.generated.ts` still imports nine legacy PPP generic assets: food-pizza, food-chicken, food-poutine, food-pita, food-burger, food-dessert, combo-pita, combo-burger, menu-rotisserie. These are used as generated catalogue/category imagery and cannot be represented as verified OOeuf photography.
- `src/config/brands.ts` describes O'oeuf as snack bar / burgers / hot dogs / poutine and uses “Big Matt”; the customer-facing positioning needs owner confirmation against the actual OOeuf brand/menu mandate before rewriting.
- Location sources conflict in scope: `brands.ts` says NDG, Saint-Léonard and Hochelaga kitchens are served; `locations.ts` currently defines only NDG and Saint-Léonard. Hochelaga postal code is H1W 2E6 in `brands.ts`, while TASK_QUEUE explicitly records conflict H1W 2E6 vs H1W 3E4. Do not publish a guessed address or silently resolve it. `locations.ts` shows Saint-Léonard as open but menuScope not-published and no marketplace ordering links; NDG has direct ordering true and Uber Eats/DoorDash marked live in brand links, but this is code configuration only, not live storefront/transaction evidence.
- `external-presence.ts` sets Skip to null; social profiles and Birdeye are null. No verified Skip storefront URL is configured.
- `integration-locations.ts` sets providerLocationId, Food Hub location code, brand ref and Clover merchant ID to null. No external order routing can be certified from these values.

### Current disposition
No safe code change was made: the blockers require Matt's logo/photo assets, approved Clover v3 items/prices, location correction, and verified merchant/platform mappings. Hiding or changing factual menu/location data without those sources risks publishing invented information. No merge, deployment, Clover write, payment or real customer order.

Next: request/receive the official assets and approved Clover v3 catalogue; confirm Hochelaga postal code and which locations are truly active for OOeuf; validate actual platform storefronts; obtain production Coolify/PostgreSQL configuration through authorized secrets; only then fix the data, test staging and release. `/healthz` must report the expected commit and a controlled non-customer order path must work before production is declared.


## 2026-12-09 20:22 EST — ChatGPT continuation: repository found, canonical notes read, CI verified

- GitHub connector authenticated as `takatakca` (`takatak.ca@gmail.com`). Official OOEUF repository: `takatakca/OOEUF.CA`; active application work is on `clone/pppmtl-structure`, draft PR #2 against `main`. PR remains open, draft, unmerged.
- Read: `README.md`, canonical `COMPANY-INFORMATION.md` v3 (2026-10-31), `AGENTS.md`, `WORKLOG.md`, `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, and `docs/DECISIONS.md`.
- Scope: O'oeuf déjeuner is franchise 3 of 18. Company master lists NDG (6280 av. Somerled), Saint-Léonard (5839 rue Jean-Talon E), and Hochelaga (3583 rue Sainte-Catherine E). App location registry currently implements NDG and Saint-Léonard only; Hochelaga scope/postal-code discrepancy remains unresolved. This project is not documented as Saint-Léonard-only.
- Company master canonical data says restaurant hours 11:00–23:00 daily and common phone +1 450-999-4999. These are repository standards, not independent confirmation of actual Saint-Léonard hours or a direct answered line. Public conflicting hours remain subject to Matt's confirmation under the explicit STOP-and-ask rule.
- Saint-Léonard code audit (read-only): `src/config/locations.ts` sets lifecycle open and 11:00–23:00 but `menuScope: "not-published"`; all its ordering destinations are null/disabled. `src/config/integration-locations.ts` configures Clover only for NDG; Saint-Léonard has no providerLocationId, Food Hub location code/ref, or Clover merchant ID. No safe UE/DD/Clover branch order path is configured.
- Current PR head tested: `dd7c31b230c2399ea5018445d9b068afa155cf29`. GitHub Actions run `48447702987` completed SUCCESS. Both jobs passed: typecheck/lint/tests/server build and PostgreSQL migrations/tenant isolation/atomic payments/durable-order/courier tests. CI is not production proof (no Coolify, production credentials, storefront availability, merchant write, real charge, customer order or delivery evidence).
- UE-01–UE-07 and DD-01–DD-07 remain manual storefront scripts and were NOT executed. They cannot be validly completed for Saint-Léonard while destinations are null and its menu is unpublished. No real order/payment was attempted.
- Google Drive unavailable in this ChatGPT session/account; no Drive notes were read or written in this pass. Prior Drive journal references in earlier handoff entries are historical and were not revalidated. GitHub is the only project record updated in this pass.
- No source code, production configuration, Clover inventory, marketplace link or live deployment was modified. No payment, merchant write, real order or customer notification was initiated. Gmail is connected, but no completion email is sent because the project remains blocked and not fully verified.
- Remaining blockers for Matt: confirm exact Saint-Léonard opening hours and direct phone; supply/confirm its Clover merchant/storefront URL and approved v3 items/prices; confirm Uber Eats and DoorDash branch storefront URLs/IDs and routing; provide official logo and approved O'oeuf photos; confirm Hochelaga scope/address; provide production Coolify/PostgreSQL setup through authorized secret handling. Then stage-test the location-specific order path and verify `/healthz` against the deployed commit before merge/release.
- Next: Matt supplies missing location/provider/asset approvals; continue on this branch, update handoff/worklog, and stage-test only after actual mappings and production prerequisites are authorized and present.
