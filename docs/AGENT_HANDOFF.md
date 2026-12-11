# Agent handoff

## 2026-12-10 — Reprise ChatGPT sans Work : contrôle GitHub, Drive, Canva et site public — NON FINALISÉ

- **Continuité.** AGENTS.md, WORKLOG.md, docs/AGENT_HANDOFF.md, docs/PROJECT_STATUS.md, docs/TASK_QUEUE.md, docs/DEPLOYMENT.md, docs/DECISIONS.md et docs/OOEUF-PHOTO-REVIEW.md relus sur la PR #2; journal Google Drive [OOEUF — Journal de finalisation](https://docs.google.com/document/d/1UgxNvD-QTrba5jJVz8uku76PRzQSitL-FIeXGUqzwX8/edit) lu. Aucune remise à zéro. `main` = `951a289e70a2dac824338b0ed9d4fe3630d5bef5`, PR #2 `clone/pppmtl-structure` = `ea8b37fd254b10ff1ca299a8caa171a344187024` avant cette note, toujours ouverte/brouillon/non fusionnée.
- **CI vérifiée sans extrapolation.** [Run 48684298479](https://github.com/takatakca/OOEUF.CA/actions/runs/48684298479) sur `ea8b37fd` = COMPLETED SUCCESS, 2/2 tâches : qualité (compilation Nitro, TypeScript, lint, tests) et PostgreSQL (migrations, rôle limité, isolation multi-tenant, paiements atomiques et travailleurs/commandes durables). Le bilan antérieur sur `98c9254d` rapportait 306 tests applicatifs, 14 tests PostgreSQL et 21 avertissements lint sans erreur. Aucune nouvelle exécution locale ni certification LIVE.
- **Site public consulté le 10 décembre.** [ooeuf.ca](https://ooeuf.ca/) affiche encore une offre déjeuner avec catégories pizza/poulet/pita/tacos/pâtes, et Montréal-Nord 6241 boul. Léger, à rapprocher de NDG 6280 av. Somerled dans le dossier maître. Le site étiquette +1 514-458-4587 « téléphone » et +1 450-999-4999 « WhatsApp », divergence avec les coordonnées canoniques. Le bouton Clover observé mène à `https://www.clover.com/online-ordering/6280` (repris sur les deux emplacements). [DoorDash 34525477](https://www.doordash.com/en-CA/store/34525477/) affiche « OOeuf is not active » : le correctif de désactivation du lien sur la PR demeure nécessaire; la production ne reflète pas la PR.
- **Preuve serveur non acquise.** `/healthz` n'a pas donné de réponse exploitable via la consultation web; l'environnement de vérification externe n'a pas résolu le DNS pour un GET direct. Ne pas déclarer un HTTP 404 *actuel* ni un SHA en production sur cette base. Aucune requête de création de commande, paiement, impression ou webhooks.
- **Canva, lecture seule, sans Work.** `get_design_pages` de Big Matt (`DAHLxaataQw`, 1 page 1600×1200) et du logo (`DAGCWyqLhVc`, 3 pages 940×788) renvoie des métadonnées et URL d'aperçus, **pas de pixels d'image consultables ici**; aucun export, aucun changement d'image. La matrice de certification reste : correspondances textuelles 12/12, examens visuels des *originaux Canva* 0/12, approbations Matt 0/12, examen des pages logo 0/3. Distinct des 24 WebP du dépôt déjà inspectés dans la passe précédente.
- **Gates encore ouvertes.** Matt doit confirmer offre déjeuner versus catalogue 12 casse-croûtes, menu v3/prix, TRIO/COMBO rondelles, prix ramassage direct, adresses/horaire/téléphone, routage marchands Clover/Food Hub/Uber/DoorDash/Skip par succursale, photos/logo officiels et approbation des assets. Identification Coolify/PostgreSQL, sauvegarde et restauration isolée, rollback, staging, SHA LIVE exact et contrôle serveur non transactionnel restent à faire avant toute fusion/publication.
- **Interdictions respectées.** Pas de Work, reset, accès à l'écran 10 ni opération sur `info@havanaresort.ca`; aucun achat, paiement, transaction, écriture Clover, création de commande, envoi externe, approbation Gmail, fusion ou déploiement. **« TERMINÉ — OOeuf » non envoyé** car 100 % LIVE non prouvé. Prochain intervenant : reprendre sur PR #2 et les décisions Matt; ne pas répéter les vérifications locales déjà vertes sans changement de code ou d'accès.

## 2026-12-10 19:44 EST — OOEuf storefront and local verification, NON FINALISÉ

Read the canonical GitHub notes on `816db77` and the [Drive journal](https://docs.google.com/document/d/1UgxNvD-QTrba5jJVz8uku76PRzQSitL-FIeXGUqzwX8/edit). Continued [draft PR #2](https://github.com/takatakca/OOEUF.CA/pull/2). The prior DoorDash correction is intact. No Canva attempt or repeat of the old CI checks.

- The search, favourites, saved cart, offer and checkout fixes in `094bb972` passed [48682558894](https://github.com/takatakca/OOEUF.CA/actions/runs/48682558894). Navigation, store availability and search changes in `dbe8e20b` passed [48683680289](https://github.com/takatakca/OOEUF.CA/actions/runs/48683680289).
- Final source `98c9254d3fca9e5a38a9c142abb429d3e0b4d203` includes Spanish control fixes. [Actions 48684068541](https://github.com/takatakca/OOEUF.CA/actions/runs/48684068541) SUCCESS 2/2. Nitro, TypeScript and lint passed with 0 errors and 21 lint warnings. Vitest passed 306 tests. The 14 tests skipped there passed in the PostgreSQL job. Locally 79 targeted Bun tests and 17 Node health-body/SQL cases passed. Earlier resource-limited local Vitest and TypeScript processes exited 137. The complete checks ran on Actions.
- Built a clean local archive of the source SHA above with frozen dependencies and no merchant or database environment. Local `/healthz` returned HTTP 200, JSON, no-store, service ooeuf and the exact SHA. The new verifier matched. Eight page requests and the sitemap returned HTTP 200. The mobile catalogue contained 12 items, two categories and one offer. All 24 WebP requests succeeded. The local validation-only endpoint rejected an empty object and a mixed basket with `menu_changed`, and Saint-Léonard with `location_not_mapped`. No order was placed.
- Chromium 158 on loopback, external requests blocked. At 390 × 860 and 1366 × 860 the 12 product dialogs each loaded the expected image ID without horizontal overflow or JavaScript exceptions. The off-menu steak sub deep link opened no product. Both sizes passed the Big Matt search-to-dialog and location checks. All four shortcuts in FR, EN and ES returned respectively 2 poutines, 6 burgers, 3 hot dogs and 1 onion-ring item. Spanish store selection was rechecked. These checks cover this path only.
- [Repository photo evidence](OOEUF-PHOTO-REVIEW.md) includes all 12 stored thumbnails, source paths, hashes and visual questions. [Status](PROJECT_STATUS.md) and [tasks](TASK_QUEUE.md) describe the shared mobile directory and price/option conflicts. No Canva matrix entry or owner approval changed. 636 cart calculations matched the historic snapshot. No approved current prices inferred.
- Public [ooeuf.ca](https://ooeuf.ca/) still advertises breakfast alongside unrelated categories. The earlier Drive entry reports a public health 404. This session could not retrieve a public health response. Local success cannot confirm the live revision. No integration, merchant write, production configuration change, customer order, transaction, purchase, merge, deployment or completion email.

**Next** — Reconcile the other session's Canva evidence first. Inspect only unresolved originals and three logo pages with authorized graphical access. Stop on authentication for Matt. Obtain the owner decisions in tasks 11–16, including v3 prices, upgrade eligibility and provider mappings. Only after separate authorization and target confirmation should the operator rehearse the [recovery plan](DEPLOYMENT.md) in isolation. Keep the completion email withheld until full verification.

## 2026-12-10 — ChatGPT: finalization audit and bounded source correction

- Re-read the canonical GitHub project notes and checked PR #2, current branch head, branch history, workflow definitions and Actions runs before changing application code. Current code/test commit: `d6eea7508b6b4acec9a8b5336431bb11c6cdac69`; PR #2 remains draft/open/unmerged against `main`.
- The code fix is limited to NDG DoorDash: the live public DoorDash page for store `34525477` states OOeuf is not active, so `src/config/brands.ts` now marks that order destination `live: false`. Added a focused regression assertion in `src/lib/brand/__tests__/brands.test.ts`. This change is on the PR branch only; it does not alter the production site until an approved merge/deploy.
- Actions run `48658604038` exposed a Prettier-only formatting issue; the corrected source/test commit is `d6eea7508b6b4acec9a8b5336431bb11c6cdac69`. Final run `48659106269` on that exact SHA completed SUCCESS with both jobs green: build, TypeScript, lint, full Vitest suite, PostgreSQL migrations, tenant isolation, atomic payments, fulfillment leases and durable-order/courier-dispatch integration tests. This verifies CI only, not production deployment or live order acceptance.
- Fresh public-site observations: breakfast positioning conflicts with the broad live menu; location block shows 6241 boul. Léger (which the company master records only as tax-file address) rather than canonical NDG 6280 av. Somerled; page phone is 514-458-4587 while 450-999-4999 is presented as WhatsApp; the NDG Uber Eats listing shows delivery unavailable, H4B 2V5 and 16:30–03:15; DoorDash store 34525477 is inactive. These are owner-data conflicts; no guessing or broad data rewrite.
- Competitor benchmark addendum covers Allô mon Coco and L'Oeufrier using official public pages. Recommended product improvements are conditional on brand/menu approval and accurate local data.
- Matt-only blockers remain: confirm restaurant address/location identity, intended breakfast vs casse-croûte positioning and current v3 catalogue/prices, direct voice phone and actual hours, location postal codes and active provider links/mappings, official logo/photos and approvals, social/rating/Skip/Birdeye identities, and production Coolify/PostgreSQL plus safe rollback/verification access.
- Google Drive is not available in this session (no Drive connector); GitHub remains the only project record updated here. No purchase, payment, Clover write, real order, external communication, secret access, merge or deployment occurred. Project remains NON FINALISÉ.


## 2026-12-10 11:30 EST — Claude (Taktak): built-site audit

PR #2 re-read after the last push: draft, open, mergeable; CI SUCCESS on the heads checked (af05431, 1e2a074, 56105b9, 6bed34c). Audit on the dev server (21 pages crawled, 23 images): no non-200 page, no broken image, no PPP/pizza/shawarma/Montréal-Nord/Sainte-Catherine/Hochelaga/O’Crêpe/514 text. Defect fixed: the /marques pages (other brands of the shared code, with pizza dishes, other-brand external links and the Hochelaga address) were reachable from the header, sitemap and llms.txt — now hidden (redirect to /). Local checks after fix: tsc 0 errors, eslint 0 errors, vitest 289 passed / 14 skipped. Found, not fixable by me: Uber Eats listing hours/postal code conflict (TASK_QUEUE item 9). Nothing deployed, merged or invented.

## 2026-12-10 morning — Claude (Taktak): competitor analysis completed

Re-read WORKLOG, handoff, task queue and Drive (the Drive connected to this session only shows my own journal doc; the older OOEUF Drive files are not found). Consulted the official competitor site notreboeufdegrace.ca and its restomontreal.ca listing; rewrote docs/COMPETITOR-notre-boeuf-de-grace.md with verified facts only. CI: runs 48529021259 (1e2a074), 48529008875 (e6a374a), 48500295066 (69a3be1) all SUCCESS; af05431 is an ancestor of the head. Still blocked on Matt: logo, real photos, Clover v3 approval, socials/Google rating/Skip/Birdeye, Hochelaga postal code, Coolify/PostgreSQL access. No deploy, no live check.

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


## 2026-12-10 02:13 EST — ChatGPT continuation: fresh public storefront audit (read-only)

- Re-read the required GitHub references before continuing: `AGENTS.md`, `COMPANY-INFORMATION.md` v3, `WORKLOG.md`, `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, and `docs/DECISIONS.md`.
- PR #2 remains open/draft/unmerged. Latest notes commit/head at start of this pass: `a088e7f6d30c223b2c85a725394fca77071e9f3b`. Actions run `48493686850` completed SUCCESS; both jobs passed (quality/typecheck/lint/tests/server build and PostgreSQL schema/tenant isolation/atomic payments/durable order/courier tests). This is CI only, not production/live transaction proof.
- Fresh official public-site inspection of `https://ooeuf.ca/` (crawl 2026-12-10): the Saint-Léonard location block is 5839 rue Jean-Talon E, Montréal QC H1S 1M4. The same Clover link `https://www.clover.com/online-ordering/6280` is linked under both Montréal-Nord and Saint-Léonard. Clover page exposes only a JavaScript shell in the public fetch. This confirms the wrong/reused Clover target remains on the public website; no production change was made.
- Official site has a distinct “Livraison Uber Eats — Saint-Léonard” link to `https://www.ubereats.com/ca/store/ooeufs-express/xVhYgqsGWi-7wmb-XskXnA`. Uber Eats public indexed listing names O'OEUFS Express at 5839 Rue Jean-Talon E, Montréal QC H1S, and advertises delivery and pickup. This is a positive storefront/address association, but the marketplace app page could not be fully opened in the public fetch; no account-specific delivery availability, cart, modifiers, checkout fees, or order was verified.
- Official site's DoorDash link points to `https://www.doordash.com/en-CA/store/34525477/`. The public page currently says “OOeuf is not active” / not available on DoorDash. It does not display a verifiable Saint-Léonard address. Do not describe DoorDash as live for Saint-Léonard.
- ON2GO's current published OOEUF location card (snapshot dated 2026-12-05) says Saint-Léonard is “Pas encore sur les applis de livraison” and lists 9:00–21:00. The official pppmtl.com brand page lists Saint-Léonard 11:00–23:00; Tripadvisor lists 08:00–23:00. Canonical COMPANY-INFORMATION v3 and app registry say 11:00–23:00, but the conflicting real-world listings trigger the owner STOP rule. Exact actual hours remain unconfirmed by Matt.
- The live ooeuf.ca public page describes a breakfast-focused brand, but its rendered catalogue includes many burgers, pizza, wings, pitas, salads, Mexican dishes, pasta and desserts. This appears inconsistent with the brand positioning and the canonical master-menu-v3 rule in GitHub. Do not edit menu or pricing without the approved v3 catalogue and owner's direction.
- Contact on ooeuf.ca distinguishes +1 514-458-4587 as telephone and +1 450-999-4999 as WhatsApp. GitHub canonical company master specifies 450-999-4999 as the common restaurant telephone; public sources have mixed assignments. Exact Saint-Léonard direct phone remains unconfirmed by Matt; do not relabel WhatsApp as direct voice line without confirmation.
- Live test-script disposition: UE-01 official button click/destination identified; UE-02 public Uber Eats listing/address found. UE-03–UE-07 (delivery address, branch availability, menu/modifiers, cart, checkout) NOT executed because app session and address-specific cart are unavailable. DD-01 official link opened; DD-02 failed (no branch address, listing inactive); DD-03–DD-07 NOT executed because store inactive. Clover target verified wrong/reused; Clover checkout not tested. No customer order, payment, external merchant write, or live config change.
- Re-read application code on the PR branch: Saint-Léonard `ordering` fields remain all null/false, `menuScope: "not-published"`; its integration mapping has null providerLocationId, Food Hub location code/ref and Clover merchant ID. NDG alone is configured for Clover in `integration-locations.ts`. This is the correct fail-closed configuration; no branch routing can safely be enabled from public links alone.
- Google Drive remains unavailable; no Drive notes were read or written. GitHub handoff and worklog are the project record updated for this pass.
- No application code or production settings changed, no links modified, no merge or deploy. No real order or payment. Gmail is connected; the requested status email can truthfully report the verified findings and outstanding items, but must not state that the project is complete.
- Remaining blockers: owner-confirmed actual hours/direct phone; correct Saint-Léonard Clover store URL/merchant mapping and approved Clover v3 menu/prices; confirm Uber Eats branch identity and perform account/address-specific cart validation; reactivate/confirm DoorDash Saint-Léonard store and correct URL or remove/disable its public link; official assets/photos and menu scope approval; production Coolify/PostgreSQL secrets and /healthz/deployed-commit + controlled non-customer server-side order verification. Then rerun full platform scripts, obtain Matt approval, and only then merge/deploy.


## 2026-12-10 05:48 EST — CI and asset discovery
- Re-read GitHub handoff/worklog/task queue and recovered Drive journal access. Run 48416466983 SUCCESS. Current PR #2 head 69a3be1bfcd439769eb8026b8d50985a2f27b880, draft/open/unmerged; run 48500295066 SUCCESS, both jobs green. 442 changed files, 13 commits before this note.
- Preserved intervening Claude cleanup: 12 neutral placeholders, 312 unrelated photo files removed, 12 remaining Clover photo IDs not owner-certified. No duplicate cleanup.
- Canva search OOEUF returned candidate designs: ooeuf DAGCWyqLhVc; O'Oeuf Déjeuner Menu DAFjRATy3XI; muffin DAGTmuAqxNg; maple crepes DAGT7IZJcws; chicken wrap DAGUgp3xMs4; red velvet DAGT3Qp6Z3E. Titles only verified; no export, approval or item matching. Next inspect designs and match to approved v3 IDs before use. Drive search found legacy price sheet and journal, no newly identified approval.
- Prior competitor Allô mon Coco analysis retained without duplication; not independently refreshed this pass. Prior public storefront audit remains historical: Uber Saint-Léonard association, DoorDash inactive, reused Clover link, Skip unverified. No new live tests. Owner approvals, Hochelaga conflict, merchant mapping, Coolify/PostgreSQL and live SHA/order proof remain blockers. No application changes, merge, deployment, purchase, payment or merchant write. Completion email withheld because project not finalized.


## 2026-12-10 — Canva/Clover reconciliation
CI 48529021259 on 1e2a0746 SUCCESS; current observed PR head 56105b9b7885f8f090541a736682b4af63e98feb, CI 48531730828 SUCCESS, draft/open/unmerged. Read GitHub and Drive journals. Extracted 12 hub IDs from brands.ts and matched all to historical Clover snapshot: Big Matt GEXZQ53GK93C0; Cheeseburger HM49MB9XYVMWT; Hamburger TNHW4S2PJPDET; Philly Burger 8RRW243269DSP; Sloppy Joe DRWRTRPHWEBSG; Burger Poisson QXSABG94QS1F0; Michigan BCFQM8RZZ9GMP; Suprême 43472J9YW6ZA0; Toasté H22MA0YY0R4TW; Poutine classique 7BF0CQ2WDEY2R; Poutine Bacon 0JWAY1VMJ2M2J; Rondelles RT6HGTMYT1F6E. Canva content read for six initial designs: DAGCWyqLhVc identity candidate (3 pages); DAFjRATy3XI breakfast menu with 6241.CA and different prices; DAGTmuAqxNg muffin, DAGT7IZJcws crepes, DAGUgp3xMs4 chicken wrap, DAGT3Qp6Z3E red velvet — none matches the 12 items. Additional content read: DAGSV_yfIqM bacon poutine and DAGSVydpedo classic poutine match names but have historical Montréal-Nord address and old prices; DAHL32H1mGc Philly Burger Seul and DAHLxpyDKFg Burger Poisson Seul match names but brand/photo provenance unverified. 4/12 textual candidates, 0/12 approved visual matches; no image previews inspected or exports. Remaining 8 need targeted search; all require visual inspection and owner approval. Do not publish historical ads or prices. No app change, transaction, merchant write, merge or deploy. Competitor Notre-Boeuf-de-Grace analysis noted in task queue. Status NON FINALISÉ.


## 2026-12-10 07:19 EST — Canva matching follow-up
CI 48539038546 on 8016fa1e SUCCESS. GitHub and Drive notes reread. 12/12 textual matches confirmed via Canva read_design: GEXZQ53GK93C0 DAHLxaataQw; HM49MB9XYVMWT DAHLxwyAID0; TNHW4S2PJPDET DAHL35WfPqI; 8RRW243269DSP DAHL32H1mGc; DRWRTRPHWEBSG DAHL3_PJX74; QXSABG94QS1F0 DAHLxpyDKFg; BCFQM8RZZ9GMP DAHL-0jrggc; 43472J9YW6ZA0 DAHL_GVu_R8; H22MA0YY0R4TW DAHL_P_Q9Ro; 7BF0CQ2WDEY2R DAHMRYQGuAM; 0JWAY1VMJ2M2J DAHMRKtfqEY; RT6HGTMYT1F6E DAGfP8wPn_s. New poutine candidates avoid historical address/price in extracted text. Thumbnail URLs returned for 12/12 but no image bytes displayed; attempted Big Matt download rejected by runtime URL access restriction. Visual inspection 0/12, approval 0/12; no claim of photographic provenance. Next obtain viewable previews through authorized Canva access and compare images; owner approval and integration deferred. No application changes, merchant writes, transaction, merge or deployment. Project NON FINALISÉ.


## 2026-12-10 — preview access retry
Re-read GitHub handoff/worklog/task queue and Drive journal. CI 48544362155 for 94a02bbb SUCCESS. Alternative Canva get_design_pages for Big Matt DAHLxaataQw returned page 1 metadata (1600x1200, thumbnail 516x387) and a signed URL, not image bytes. Runtime download rejected URL as not previously viewed; private connector URL not sent to public web search. Available browser connector is read-only tab text, not graphical control. Visual inspection remains 0/12; textual mapping 12/12 unchanged. Next use authorized Work browser or upload actual Canva exports to inspect all 12. No merchant write, payment, fusion or deployment. NON FINALISÉ.


# OOEuf — Matrice de certification Canva–Clover

2026-12-10. CI 48548389268 SUCCESS sur 592b9cc3. Correspondances textuelles 12/12; inspection 0/12; approbation 0/12. Liens de consultation Canva précédemment retournés, page 1 pour chaque produit; ouvrir avec session authentifiée. Noms de fichiers proposés pour exports de contrôle uniquement, aucun fichier créé ni intégré. Les URL signées temporaires ne sont pas conservées.

| Produit | Clover ID | Canva design ID | Aperçu | Export attendu | Visuel | Approbation |
|---|---|---|---|---|---|---|
| Big Matt | GEXZQ53GK93C0 | DAHLxaataQw | [Page 1](https://www.canva.com/d/da_YVltynuN_oL7) | GEXZQ53GK93C0.png | ☐ | ☐ |
| Cheeseburger | HM49MB9XYVMWT | DAHLxwyAID0 | [Page 1](https://www.canva.com/d/glHet_nPxhnMySH) | HM49MB9XYVMWT.png | ☐ | ☐ |
| Hamburger | TNHW4S2PJPDET | DAHL35WfPqI | [Page 1](https://www.canva.com/d/cUEUaIGsUinhyPs) | TNHW4S2PJPDET.png | ☐ | ☐ |
| Philly Burger | 8RRW243269DSP | DAHL32H1mGc | [Page 1](https://www.canva.com/d/jqRNcjErlhykpkB) | 8RRW243269DSP.png | ☐ | ☐ |
| Sloppy Joe | DRWRTRPHWEBSG | DAHL3_PJX74 | [Page 1](https://www.canva.com/d/4GCfg1ugCMV73yF) | DRWRTRPHWEBSG.png | ☐ | ☐ |
| Burger poisson | QXSABG94QS1F0 | DAHLxpyDKFg | [Page 1](https://www.canva.com/d/JEnvl1GXiq6ClC6) | QXSABG94QS1F0.png | ☐ | ☐ |
| Hot-dog Michigan | BCFQM8RZZ9GMP | DAHL-0jrggc | [Page 1](https://www.canva.com/d/se8r9lBSu6fDp4d) | BCFQM8RZZ9GMP.png | ☐ | ☐ |
| Hot-dog suprême | 43472J9YW6ZA0 | DAHL_GVu_R8 | [Page 1](https://www.canva.com/d/V_vfD-5nnjvOY2f) | 43472J9YW6ZA0.png | ☐ | ☐ |
| Hot-dog toasté | H22MA0YY0R4TW | DAHL_P_Q9Ro | [Page 1](https://www.canva.com/d/jw-IVAqhrpNJ7Dh) | H22MA0YY0R4TW.png | ☐ | ☐ |
| Poutine classique | 7BF0CQ2WDEY2R | DAHMRYQGuAM | [Page 1](https://www.canva.com/d/-6Fj5jyMaTKQ0-H) | 7BF0CQ2WDEY2R.png | ☐ | ☐ |
| Poutine bacon | 0JWAY1VMJ2M2J | DAHMRKtfqEY | [Page 1](https://www.canva.com/d/_Kot_3mLj-vv7h2) | 0JWAY1VMJ2M2J.png | ☐ | ☐ |
| Rondelles d'oignon | RT6HGTMYT1F6E | DAGfP8wPn_s | [Page 1](https://www.canva.com/d/IF6IgSqJngMD7Cr) | RT6HGTMYT1F6E.png | ☐ | ☐ |

## Logo — inventaire des trois pages

Design DAGCWyqLhVc, [consultation](https://www.canva.com/d/gqdI8R9aTQ7VjSU), 940 × 788 par page selon métadonnées antérieures. Aucun choix de logo.

| Page | Page ID | Export attendu | Visuel | Approbation Matt |
|---|---|---|---|---|
| 1 | PBls471rSSzPl7C4 | ooeuf-logo-p01.png | ☐ | ☐ |
| 2 | PBmt5hXlByTS6sn1 | ooeuf-logo-p02.png | ☐ | ☐ |
| 3 | PBm3r7HrnjQgMHw1 | ooeuf-logo-p03.png | ☐ | ☐ |

## Protocole Work
Ouvrir chaque référence, afficher la vraie image, comparer au nom et à la variante Clover, vérifier absence de prix/adresse obsolètes, logo tiers et accompagnements non inclus; noter anomalies, date, examinateur et preuve/export. Cocher visuel seulement après examen réel et conformité; approbation uniquement sur décision Matt documentée. Ne pas intégrer, fusionner, déployer, payer ni écrire dans Clover. Logo: examiner chaque page séparément, laisser choix à Matt. Projet NON FINALISÉ.


## 2026-12-10 11:26 EST — Work browser availability check
Re-read GitHub handoff/worklog/task queue and Drive certification matrix. CI 48550112181 on 56646b81 completed SUCCESS, both jobs green. Browser list_tabs returned no Canva tab; available browser tools read existing tab text only, no graphical Work control in this session. Authentication status unknown; no password requested or submitted. No repeat text searches or blocked downloads. Matrix unchanged: 12/12 textual matches, 0/12 visual inspections, 0/12 approvals, 0/3 logo pages inspected. Next actual Work session must open matrix links with authenticated Canva; if login required stop for Matt. No integration, merchant write, purchase, payment, merge or deploy. Prior status email ID 1a260c67aae46786 acknowledged. This pass NON FINALISÉ.


## 2026-12-10 15:28 EST — CI and browser-context check
Re-read GitHub handoff, worklog, task queue and Drive certification matrix. CI 48592918746 on d02ae7508ee9f92be225f3911bac829a65a705e5 completed SUCCESS, 2/2 jobs (quality and PostgreSQL isolation). PR #2 head confirmed d02ae750 before documentation changes, main 951a289e, open/draft/unmerged. Browser access attempt returned: 'Browser access requires the originating browser context. Open ChatGPT in the browser with the connected extension and try again.' This Chat session exposes read-only browser tools, not graphical Work control. No Canva authentication page reached; no password, code or approval submitted. No repeated textual searches or blocked downloads. Matrix remains 12/12 textual matches, 0/12 photos visually examined, 0/12 official approvals, 0/3 logo pages examined; anomalies not assessable. Next action: actual Work session with graphical browser access, authenticated Canva, open 12 product and 3 logo references from existing matrix. Stop for Matt if authentication required. No app integration, Clover write, merge, production release, transaction or purchase. Project NON FINALISÉ.


## 2026-12-10 15:32 EST — CI and single browser retry
Re-read GitHub handoff/worklog/task queue and Google Drive matrix/journal. Run 48640470001 on 42ded2ea356bf1a2df22312859828772dab1a488 completed SUCCESS, 2/2 jobs (quality and PostgreSQL isolation). Single browser retry returned 'Browser access requires the originating browser context. Open ChatGPT in the browser with the connected extension and try again.' No Canva page reached, authentication status unknown, no credentials/codes/approval submitted. No repeated text search or blocked download. Matrix unchanged: 12/12 textual matches, 0/12 photo inspections, 0/12 official approvals, 0/3 logo inspections; anomalies not assessable. Next: open a real Work thread with graphical browser access, read this matrix, open the 12 product designs and 3 logo pages individually, record evidence and anomalies, stop for Matt at any authentication prompt. Do not repeat browser retries or generate further documentation-only CI loops in Chat until browser access changes. No Clover write, integration, merge, production release, transaction or purchase. Project NON FINALISÉ. This bounded retry and documentation task is complete; status email requested, not a LIVE completion claim.
