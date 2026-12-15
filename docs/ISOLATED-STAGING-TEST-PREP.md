# OOEUF — Isolated staging test preparation

**Status:** PREPARED, NOT EXECUTED. This is a test plan and evidence record only. No merge, deployment, production mutation, Clover access, merchant write, customer order, payment, purchase, email or external message was made.

**Date:** 2026-12-14, approximately 02:34 EST  
**PR:** [#2](https://github.com/takatakca/OOEUF.CA/pull/2), `clone/pppmtl-structure`  
**Verified source head before this documentation update:** `6d0689d0d43ebdcaee6871f972ac6d3d78371115`  
**Exact-head CI:** [49235761093](https://github.com/takatakca/OOEUF.CA/actions/runs/49235761093) — COMPLETED / SUCCESS, 2/2 jobs. PR remains OPEN / DRAFT / UNMERGED.

## 1. Exact-head CI evidence

The exact workflow run for `6d0689d0d43ebdcaee6871f972ac6d3d78371115` completed with both jobs successful:

- Quality job `151469439001`: release-identity checker (12 offline tests), Nitro server build, TypeScript, ESLint and Vitest all successful. Vitest: **38 files passed / 4 skipped; 326 tests passed / 14 skipped**. The four skipped PostgreSQL suites (7 durable-order, 4 dispatch, 2 BMO and 1 Interac test) are run in the dedicated database job below.
- PostgreSQL job `151469439371`: SQL migration structural/integrity preflight **5/5 passed**; migrations `0001`–`0004` applied to the job's ephemeral PostgreSQL service; limited role `ppp_ci_role` created; tenant isolation, atomic-payment and fenced-lease SQL fixtures executed; real-PostgreSQL integration tests **14/14 passed** (7 durable orders, 4 courier dispatch, 1 Interac and 2 BMO).
- The provider-facing test suites stub/mock `fetch` and use test-only provider values; this is not a live Clover, DoorDash, Uber or BMO transaction.
- Workflow artifact inventory: **empty**. CI success is not a production image digest, Coolify deployment, live database proof or rollback rehearsal.
- The immediately preceding app/test head `ef08450eff70e938e44a8dfda13f2261de7f9086` passed [49235553215](https://github.com/takatakca/OOEUF.CA/actions/runs/49235553215) 2/2; the preceding checkpoint `3bc7526cf638c0fc0cbc2b8bf7e6ba72aa765cc2` passed [49233832675](https://github.com/takatakca/OOEUF.CA/actions/runs/49233832675) 2/2.

## 2. Catalogue and price authority — no data changed

The controlling owner instruction is [takatak-v1/docs/INSTRUCTIONS-MATT.md](https://github.com/takatakca/takatak-v1/blob/main/docs/INSTRUCTIONS-MATT.md), dated 2026-12-10 22:00 EST, blob `b025ea1c479cfb1a3f450ec84a701a7a5684d9f6`. It supersedes the conflicting 2026-10-23 Drive catalogue v3 rules for bowls and pickup pricing:

- Master reference: **198**; online menu target: **195**.
- Three Chef's Bowls are marketing and **excluded from the online menu**: “Bol Choix du Chef — Salade régulière”, “Bol Choix du Chef — Salade César” and “Bol Choix du Chef — Salade grecque”.
- Pickup/ramassage: base price **+15%**; delivery: base price **+20%**.
- The three phone-only promotions identified in v3 are “Promo — Une pizza large 14\" (emporter seulement)”, “Promo — Repas familial (emporter seulement)” and “Promo — Super familial (emporter seulement)”; they remain display-only and must not be created as online/Clover orderable items.
- Nineteen Clover items without a timeslot were already created and verified on 2026-12-10; do not recreate them.
- The v3 document's 19 category totals sum to 198. Its older 3 bowls at +40% online and pickup at poster price are superseded by the later Matt instruction. v3 still documents TRIO +$5 / COMBO +$7; no conflicting later instruction was found in the files read in this pass.
- The v3 document is internally inconsistent: its opening summary says 198 and its 19 category totals sum to 198, but its final section says 199 and gives the arithmetic 176 - 7 + 30 = 199. The newer 2026-12-10 Matt instruction explicitly sets the master at 198 / online at 195 and controls the policy, but no row-level evidence resolves the extra v3 count. Do not silently delete/merge a row or assume it is CLEAN WATER.

**Scope mismatch still present in candidate code:** `src/data/catalog.generated.ts` has 175 generated products / 17 categories sourced from the Po Poulet NDG menu; `src/config/brands.ts` has 12 OOEUF rail IDs and `src/lib/hub-menu.ts` filters the customer-facing OOEUF menu to those mapped IDs. The older OOEUF `docs/DECISIONS.md` 12-item scope conflicts with Matt's newer same-menu-across-franchises instruction. The current public OOEUF page displays 193 products / 17 categories; Uber Eats exposes 18 categories including Chef's Bowls. These are four different states and must not be conflated. The row-level manifest [OOEUF-CATALOGUE-198-195-MANIFEST-2026-12-14.md](OOEUF-CATALOGUE-198-195-MANIFEST-2026-12-14.md) is now prepared and independently checked against the Drive source: 198 source product headings matched 198 manifest rows after accent/case/punctuation normalization, with 0 missing, 0 extra and 0 duplicate titles. Classification is 192 online-orderable candidates + 3 phone-only display records = 195 visible, plus 3 excluded bowls = 198 master. The source's `Desserts (17)` category heading has only 16 actual product fiches; summing the category headings gives 199, while actual fiches and the owner's master count are 198. The count ambiguity is therefore identified, not a 199th product. Candidate-to-master Clover ID, base price, modifiers and location mapping remains unverified; no catalogue change is authorized or made. **No item, price, modifier, bowl, promotion, mapping or Clover record was changed in this pass. The shared generated source also still contains `CLEAN WATER` and `Cheesecake CHOCOLAT CHIPS`, both discontinued in the master; the current OOEUF 12-item rails are only burgers/hot-dogs/poutines, so these two shared-pool records are not exposed by that current OOEUF filter. Do not delete them from the shared pool without a controlled cross-brand replacement.**

## 3. Public storefront and platform snapshot (read-only)

### Storefront and canonical host

- `https://ooeuf.ca/` and the approved alias `https://ooeuf.on2go.ca/` currently render the OOEUF homepage. Both show **193 menu items / 17 categories**, direct pickup/delivery messaging for NDG, Rewards not yet accruing, online gift-card purchase unavailable and the app preview labelled demo.
- The old-domain root canonical is `https://ooeuf.ca/`; the ON2GO alias root canonical is `https://ooeuf.on2go.ca/`. The 2026-12-11 owner routing notes and BMBD canonical proof identify `ooeuf.on2go.ca` as the approved brand alias/canonical. Do not assume the old domain redirects; verify redirect chains separately.
- Live `/locations` has correct visible O'oeuf locations but stale BMBD metadata: title “Bin Molle & Bin Dure Locations” and a BMBD description. Live `/track` has title “Track your BMBD order” and a visible “BMBD Direct” option. The homepage footer still says “Appeler BMBD”.
- Candidate OOEUF branch source has O'oeuf-specific `locations.index.tsx`, `track.tsx`, `need-help.tsx` and footer copy. The public shared app has not yet reflected all of that candidate source.
- Read-only GETs to `/healthz` on `ooeuf.ca`, `www.ooeuf.ca` and `ooeuf.on2go.ca` each returned JSON body `{"status":"ok","service":"bmbd","commit":"2d547be0f50e200a4da926d0d208ee5696ef772a"}`. BMBD's deployed health route hardcodes `service:"bmbd"`; the 2026-12-11 ON2GO architecture documents a shared BMBD app with 17 brand aliases. This is **not** evidence of a Coolify 503 or by itself proof of wrong brand routing. It means the release check must be topology-aware:
  - Shared-app path: expect the shared service identity and prove O'oeuf brand resolution, page content and canonical host.
  - Standalone OOEUF candidate path: expect `service:"ooeuf"` plus the exact candidate SHA and immutable artifact digest.
- The candidate's `scripts/check-release-health.mjs` currently hardcodes `service === "ooeuf"`; do not run it against the current shared-BMBD host and mislabel the expected `bmbd` identity as a deployment fault. The candidate `src/config/site.ts` still sets `SITE_URL=https://ooeuf.ca`; reconcile that with the approved ON2GO alias before using a standalone candidate deployment.

### Delivery platforms

- [Uber Eats — O'OEUFS EXPRESS (NDG)](https://www.ubereats.com/ca-fr/store/ooeufs-express-ndg/bLs3TMOiWVG4jBEUK9USGg): default view says “Livraison non disponible”, but its FAQ says a delivery address is required to determine local availability. No address was entered, so global delivery availability is **not** established. The listing shows 6280 Avenue Somerled, postal code **H4B 2V5** (site canonical **H3X 2B6**), hours **16:30–03:15** (site currently displays **11:00–23:00**) and 18 categories including “Bol Choix du Chef”.
- [DoorDash — store 34525477](https://www.doordash.com/fr-CA/store/34525477/): current public fetch resolves to the OOeuf Montréal store and says “Ce commerce n’est pas disponible pour les commandes.” The public OOEUF homepage still exposes a DoorDash link. Candidate brand config already marks NDG DoorDash `live:false`; do not reactivate or change provider records without authorized owner/provider access.
- No login, delivery-address entry, cart addition, order, checkout, payment, Clover access or provider-account write was performed.

## 4. Safe isolated-test sequence — prepared, not run against staging

### A. Before starting an app process

1. Obtain the authorized staging hostname, deployment topology (shared BMBD alias or standalone OOEUF), Coolify app/environment/UUID and exact candidate SHA. Do not use production hosts as a staging target.
2. Use a **disposable PostgreSQL 16 database**, migrations `0001`–`0004`, a restricted non-superuser/non-`BYPASSRLS` application role, synthetic tenant IDs and synthetic fixtures only. Never copy production customer/order data.
3. Do not provide real Clover, DoorDash, Uber, BMO, Interac or Twilio credentials. Block outbound provider egress at the network layer.
4. Important worker hazard: `src/server.ts` starts the Clover fulfillment loop and BMO polling loop whenever `DATABASE_URL` exists. Before starting a staging server, prove the test database is isolated, the fulfillment outbox and BMO pending work are empty, provider egress is blocked and worker ownership is isolated. If any of those cannot be proven, **do not start the server with `DATABASE_URL` set**; continue with offline tests only.
5. Never point staging to the production database, reuse production secrets or allow a test worker to see a real pending print/payment/order.

### B. Reuse the already-green CI isolation coverage

On a disposable PostgreSQL 16 instance only, the existing CI job provides the reference sequence:

- Apply `db/migrations/0001_ppp_orders.sql` through `0004_ppp_integration_tokens.sql`.
- Create a restricted application role equivalent to `ppp_ci_role`.
- Execute `db/tests/tenant-isolation.sql`, `db/tests/atomic-payments.sql` and `db/tests/fulfillment-leases.sql`; the SQL fixtures are transactional and roll back.
- Run the exact PG integration command from CI with `PPP_TEST_DATABASE_URL` set to the disposable database:
  `bunx vitest run src/lib/orders/__tests__/durable-orders.pg.test.ts src/lib/delivery/__tests__/dispatch.pg.test.ts src/lib/payments/__tests__/interac.pg.test.ts src/lib/payments/bmo/__tests__/bmo.pg.test.ts`.
- The current CI has already passed these 14 tests using provider mocks. Do not replace mocks with real Clover or courier calls.

### C. Read-only application checks on the approved staging host

1. Capture direct HTTPS responses for `/`, `/locations`, `/track`, `/help` and `/healthz` for apex, www and approved alias in one time window. Record final URL, redirect chain, HTTP status, canonical, title, description, OG metadata, visible brand labels and inactive order links.
2. For a shared deployment, verify the host resolves to brand `ooeuf` and that the canonical is `https://ooeuf.on2go.ca`; expect the shared service identity. For a standalone deployment, require `service:"ooeuf"`, the full 40-character approved SHA and an independently matched immutable artifact digest.
3. Use `node scripts/check-release-health.mjs "$EXPECTED_SHA" < health.json` only for the standalone OOEUF health contract; this script intentionally requires `service:"ooeuf"`. Check HTTP status and headers separately; the script verifies the body only.
4. Read `GET /api/mobile/v1/catalog` only after the approved catalogue/brand scope is settled. It is a read-only check; compare against a frozen approved manifest, not against the current 175/12 candidate or the public 193 count by assumption.
5. On staging only, the documented invalid-input probe is `POST /api/mobile/v1/orders/check` with body `{}` and `Content-Type: application/json`; expected HTTP 200, `valid:false`, `errors[0].code:"menu_changed"`. This validates input without creating an order. Never call `/place`, checkout, webhook, print, courier dispatch or any payment/fulfillment endpoint during this pass.
6. Verify the noindex mobile return/privacy/deletion drafts as static content only. The app-return draft exposes a manual deep link only for a validated `ord_` ID; `paid=1` is not payment proof. Privacy/deletion drafts remain non-actionable review skeletons, not publishable legal policies.
7. Rehearse backup restore and rollback in isolated staging, verify worker shutdown/restart and prove no provider egress. Record artifact digest, database migration version, tenant/role checks and before/after health identity.

### D. Evidence record required before promotion

Record one row per host with: timestamp, hostname, redirect chain, HTTP status, final canonical URL, page title/description/OG, resolved brand ID, `/healthz` service/SHA, artifact digest, database migration/tenant/role result, worker/egress proof, read-only catalogue count and invalid-order-check response. Do not include secrets or customer data.

**Not executed:** no staging hostname, Coolify target, isolated restore/rollback rehearsal or operator-supplied artifact digest was available in this pass. The above is preparation, not a staging or LIVE pass. No merge, deploy, Clover/provider operation, order, payment, customer data, DNS, production database, secret, reset, disconnect, email or external message.
