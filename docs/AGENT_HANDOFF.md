# Agent handoff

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
