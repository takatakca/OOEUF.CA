# Project status

## 2026-12-10 — OOEuf storefront checks on PR #2

- The storefront now uses the 12 OOEuf mappings for typed and voice queries, suggestions, direct product links, offers, favourites, saved baskets and reorders. The web and mobile checkout entry points reject off-menu lines, mixed baskets and unpublished restaurants before an order is created. Internal lookups remain available to the shared engine.
- The location selector, header, footer and mobile navigation distinguish an open restaurant from an orderable restaurant. Saint-Léonard has no direct menu. Its page no longer suggests a pickup or provider link for NDG. The OOEuf `/llms.txt` lists its two registered locations and publishes order and menu links only for NDG. Spanish search and location controls have been corrected. A complete translation review remains open.
- [Photo review](OOEUF-PHOTO-REVIEW.md) covers the 12 stored thumbnails and file pairs only. The other session reported progress on Big Matt in Drive. No conclusion on Canva designs or owner approval follows from these local images.
- The [release and rollback plan](DEPLOYMENT.md) is proposed. The operator must still identify the target, verify an isolated restore and rehearse a rollback. The October 29 snapshot, static store flags and local responses cannot confirm current business data or live order readiness.
- The shared MontrealHub mobile catalogue still carries a directory of 16 brands and three kitchens by design (see [contract tests](../src/lib/mobile/__tests__/mobile-api.test.ts)). The 12 item records are separate from that directory. Confirm its intended audience before changing the shared mobile contract. The raw public Clover inventory route supports snapshot refresh and was not called. No merchant data, image or live service was changed.

Verified locally (2026-12-06): `tsc --noEmit` 0 errors · `eslint .` 0 errors (21 pre-existing style warnings) · `vitest run` 288 passed, 14 skipped · `vite build` OK.

NOT verified: no deployment, no live server-side check, no Clover write, no real order. Nothing here proves the site is live.

Exists in code: home, menu, /offers, /rewards, order, contact (copied from pppmtl). Data: O’oeuf only.


## 2026-12-10 — Current finalization audit

- Exact repository: `takatakca/OOEUF.CA`; active application branch `clone/pppmtl-structure`; PR #2 remains draft/open and unmerged against `main`.
- Code/test change on the branch: NDG DoorDash store `34525477` is now `live: false` because the official public DoorDash page states that OOeuf is not active. Added a regression test. This is a source-branch correction only; the production website has not been changed by this PR.
- Final code/test commit `d6eea7508b6b4acec9a8b5336431bb11c6cdac69` passed Actions run `48659106269` (SUCCESS, 2/2 jobs): Nitro server build, TypeScript, ESLint, Vitest application/security/order/brand/integration tests, PostgreSQL migrations, limited-role tenant isolation, atomic-payment and fulfillment-lease checks, and durable-order/courier-dispatch tests. CI does not prove production Coolify/PostgreSQL configuration, production /healthz SHA, a real storefront checkout, or a live deployment.
- Public site audit: the live page still presents a breakfast proposition but exposes a broad mixed catalogue (including pizza, wings/chicken, pitas, tacos, pasta and desserts). Its location block lists `6241 boul. Léger, Montréal, QC H1G 6K8`, while the company master and application record list NDG at `6280 av. Somerled, Montréal, QC H3X 2B6`; the company master identifies 6241 boul. Léger as the tax-file address, not the NDG restaurant address. Do not infer or publish a correction without Matt's confirmation.
- Public contact audit: the live page labels `+1 514-458-4587` as telephone and `+1 450-999-4999` as WhatsApp, while the current canonical brand master says `+1 450-999-4999` is the restaurant phone. Exact direct voice line requires Matt's confirmation.
- Public NDG Uber Eats listing is visible but currently says delivery unavailable; it displays `6280 Avenue Somerled`, postal code `H4B 2V5`, and hours `16:30–03:15`, conflicting with the canonical postal code `H3X 2B6` and 11:00–23:00 schedule. Do not overwrite either source until the owner reconciles it.
- Direct competitor benchmark refreshed from official sites: Allô mon Coco promotes location search, kids' menu, nutrition/allergen information, online takeout/delivery, social channels and gift cards; L'Oeufrier distinguishes breakfast/lunch/kids/beverage menus and promotes location search, online ordering, gift cards and loyalty. See competitor addendum below.
- Not certified: current production commit/deployment, Coolify/PostgreSQL production configuration, server-side health/order path, branch-specific Clover/provider mapping, a working delivery checkout, approved v3 item/price data, original photo/logo approvals, socials/ratings/Skip/Birdeye, and Hochelaga scope/postal address.
- Disposition: NON FINALISÉ — do not merge or deploy. No payment, purchase, Clover write, customer order, external message, secret handling or production configuration change was performed.


## 2026-12-14 ~04:33 EST — current successor status

- Current PR #2 HEAD before this documentation update: `c726d8ca73fd97d66fc00a3f7f9533e79ec2b122`, OPEN/DRAFT/UNMERGED. Exact-head CI run `49252098119` completed SUCCESS, 2/2 jobs; no artifacts and no deployment workflow.
- Fresh public health GETs on apex and ON2GO alias identify the shared BMBD service and SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`. This is not proof that the OOEUF candidate is deployed.
- Fresh public Clover menu GET returns HTTP 503 on both hosts. Legal routes `/terms` and `/privacy` return 404; the published privacy, deletion and app-return pages are BMBD/MontrealHub content, not OOEUF-approved release pages.
- Homepage still displays 193 items and BMBD support/location metadata remains on public routes. No ordering/payment workflow was exercised.
- Status: NON FINALISÉ / NO-GO LIVE. Remaining dependencies are owner-approved catalogue/location/canonical/legal/mobile facts, operator read-only Clover export, and authorized isolated staging/Coolify/PostgreSQL/backup/rollback plus exact-SHA/digest release proof. No production changes.
