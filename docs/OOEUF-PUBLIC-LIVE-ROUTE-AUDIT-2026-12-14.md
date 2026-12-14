# OOEUF — public LIVE route and shared-service audit

**Audit date:** 2026-12-14  
**Scope:** read-only public GETs, GitHub source/history and CI/CD metadata. No login, personal-data submission, cart mutation, order, checkout, payment, email, external message, reset, logout, merge or deployment.

## 1. Shared production identity — verified

Fresh `GET /healthz` on all three hosts returned the same body:

```json
{"status":"ok","service":"bmbd","commit":"2d547be0f50e200a4da926d0d208ee5696ef772a"}
```

- `https://ooeuf.ca/healthz`
- `https://www.ooeuf.ca/healthz`
- `https://ooeuf.on2go.ca/healthz`

The SHA is a real commit in [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA/commit/2d547be0f50e200a4da926d0d208ee5696ef772a), merged by BMBD PR #46. The BMBD source health route returns `service:"bmbd"`. The shared-service identity is expected under the documented ON2GO architecture; do **not** classify `bmbd` alone as a routing error.

## 2. Live menu count and 196th item

Fresh public GETs show:

- OOEUF homepage: **193 articles** in the homepage counter.
- `/menu`: **17 categories · 196 products**.
- `/order?category=cat-family-combos`: the item **service traiteur NOEL**, price **434.88 $**, and an `Ajouter` control are present in rendered HTML. The image URL contains Clover ID `7X4NWSHNHSJTM`.
- The merged BMBD PR #46 records the owner instruction of 2026-12-11 and updates the shared source from 198→199 master rows, 195→196 online menu rows, and 192→193 commandable items. The three phone-pickup offers account for the difference between 193 commandable and 196 total menu products.

The previous 195-row crosswalk remains the historical baseline for the Drive master v3 (198 rows). A current **196-row** crosswalk is now provided separately:
- [OOEUF live 196-row crosswalk](OOEUF-CLOVER-LIVE-196-ITEM-MAPPING-2026-12-14.csv)

Current crosswalk totals: **196 rows = 193 orderable candidates + 3 phone-only display rows**; 182 rows have Clover item IDs, 11 orderable rows remain without standalone Clover IDs. The new catering row is separately source-verified from BMBD PR #46 and is not falsely attributed to the 2026-10-29 Clover snapshot or the Drive 198-row master.

Baseline price audit was corrected: **180/181** item-level baseline mappings match the snapshot vs master store price; **1/181** mismatch remains (Poutine Steak +1.44 $). The new catering item is priced from the merged BMBD source, not compared against the older snapshot. Whole-cake and whole-cheesecake modifier-only price exceptions remain as described in the baseline report.

## 3. OOEUF-specific storefront and ordering UI

- The live `/order` page renders pickup/delivery controls, a 17-category selector, product cards and a phone fallback. This confirms the menu UI is present; it does **not** prove cart persistence, checkout, payment or fulfilment. No item was selected and no order path was submitted.
- Live `/track` metadata says **Track your BMBD order**; the rendered provider buttons include **BMBD Direct**, Téléphone and Uber Eats. Candidate OOEUF source has OOEUF-specific metadata and provider naming; the shared production page has not caught up.
- Live `/locations/ndg` and `/locations/saint-leonard` metadata/body still use **Bin Molle & Bin Dure**. The links point to BMBD-branded Uber Eats storefronts. The address and hours are visible, but brand identity and channel ownership remain unapproved/unreconciled.
- Root canonical metadata is self-canonical on both `https://ooeuf.ca/` and `https://ooeuf.on2go.ca/`. Candidate OOEUF source `brandOrigin()` resolves the brand domain to `https://ooeuf.ca`; it does not model the approved ON2GO alias as a canonical host. Owner/SEO decision is required before changing redirects, canonical tags or sitemap.

## 4. Legal and mobile return routes — material mismatch

Fresh GET-only results:

| Route | Public result |
|---|---|
| `/terms` | 404 on apex and ON2GO alias |
| `/privacy` | 404 on apex and ON2GO alias |
| `/privacy.html` | 200; title identifies MontrealHub / Bin Molle & Bin Dure; robots `index, follow`; links to `support@takatak.ca` |
| `/data-deletion.html` | 200; title identifies MontrealHub / Bin Molle & Bin Dure; page claims deletion within 30 days and links to the same email; mailbox and operational SLA not verified |
| `/app-return.html` | 200; title identifies MontrealHub; `noindex,nofollow`; app link is `montrealhub://orders` |

Candidate OOEUF Clover callback code constructs `/app-return.html?order=<id>&paid=1` (or failure/cancelled) and the candidate static page validates the order ID then links to `montrealhub://order/<id>`. The current live generic link `montrealhub://orders` does not carry the order ID and does not match the candidate callback contract. No payment was initiated and no native app was opened.

Candidate `public/privacy.html` and `public/data-deletion.html` in OOEUF.CA are explicitly DRAFT/noindex placeholders, not approved consumer legal text. BMBD PR #65 remains a separate draft terms shell; another thread is already advancing the shared checkout/terms test work, so this audit does not duplicate those code changes.

## 5. Shared-service release state and coordination

- BMBD live SHA: `2d547be0f50e200a4da926d0d208ee5696ef772a`.
- BMBD main HEAD: `240dcb32b4be4fa8e0647c3677d8e38b7ad3116d`, **64 commits ahead / 0 behind** the deployed SHA.
- BMBD main CI run `49245846662`: SUCCESS, 2/2.
- BMBD CD run `49245957032`: SUCCESS as a workflow, but all production steps (credential check, Coolify sync, deploy queue, observation and exact-LIVE proof) were SKIPPED because this main update was documentation-only. No deployment occurred.
- Earlier application CD run `49212454408` failed at the Coolify credential check; sync/deploy/observe were skipped and exact-LIVE proof failed. The app-scoped token value/status has not been read. BMBD notes record the missing-token message; the operator/admin must handle the credential outside chat.
- BMBD code commits `28a132cc...` (fail-closed on incomplete Clover inventory) and `c392a781...` (reject unavailable mandatory options) are on BMBD main after the live SHA; they are not proven deployed to the current live build.
- BMBD PR #64 is an active TEST-ONLY public checkout proof branch (latest observed HEAD `6919d096...`, latest observed CI run `49250212565` failed). Another thread is advancing it; no duplicate checkout test work was started here.
- BMBD PR #65 terms shell and #62/#63 metadata changes remain drafts. No approval/merge/deployment is inferred.

OOEUF.CA PR #2 remains OPEN / DRAFT / UNMERGED on `clone/pppmtl-structure`, HEAD `77f90c191aa45f90281d00640b8fc3815d1df15b`; exact-head CI run `49244862033` is SUCCESS. The OOEUF repository has only `.github/workflows/ci.yml`; it has no production deployment workflow. A green CI run does not deploy this branch.

## 6. Exact blockers / next actions

1. Authorized operator/admin must provision and use the app-scoped BMBD Coolify credential, then perform the separately authorized release procedure and prove the exact approved SHA on apex/www/alias. No secret value in chat; no deployment from this audit.
2. Resolve whether BMBD main or OOEUF PR #2 is the intended source of truth for the live shared storefront; do not merge PR #2 into the shared app by assumption.
3. Reconcile the full current 196 live rows against the fresh operator-provided Clover export, including merchant/location IDs and item availability. Keep the 11 no-standalone rows, Poutine Steak price variance, cake modifiers and phone-only promos blocked pending owner approval.
4. Owner/SEO decides canonical host (`ooeuf.ca` vs `ooeuf.on2go.ca`) and approves the location-brand copy and merchant links.
5. Legal owner/reviewer supplies approved OOEUF customer Terms and Privacy facts. Reconcile public MontrealHub/BMBD privacy and deletion claims with the OOEUF-specific policy. Do not send an email or claim the support mailbox/SLA is verified.
6. Align the live mobile return deep-link with the actual native app scheme and order-ID contract; then run a safe test-only callback acceptance suite. Do not test by initiating a real payment.
7. Another thread is already handling BMBD PR #64 checkout proof and PR #65 terms draft; coordinate through BMBD shared notes rather than duplicate that work.

**Safety:** no login/logout, email, external send, purchase, order, payment, reset, disconnect, merge, deployment, Coolify/DNS/Clover/merchant/catalogue/price mutation, production database access, or action on `inntime.ca`.


### Fresh Clover and checkout GET — 2026-12-14 09:13 UTC

- `GET https://ooeuf.on2go.ca/api/public/clover-menu` returned **HTTP 503**.
- `GET https://ooeuf.ca/api/public/clover-menu` returned **HTTP 503**.
- The public route's exact failure body is `Live Clover menu unavailable`. BMBD source `src/routes/api/public/clover-menu.ts` returns 503 when `fetchLiveInventory()` cannot provide a complete normalized inventory. Source requires all three reads: items, modifier_groups and categories. Public response does not reveal which upstream read failed; no credentials or server logs were accessed.
- `GET /api/mobile/v1/catalog` returned a large response generated at `2026-12-14T09:13:04.890Z`; the reader capped extraction at 1,000,000 characters, so the full JSON and checkout flags could not be verified.
- `GET /checkout` on apex and alias returned a page with an empty cart and BMBD checkout metadata; no form, input or payment control was rendered with the cart empty. No checkout or payment path was exercised.

This supersedes any implication that public menu visibility proves live Clover inventory availability. The current 196-row mapping labels the catering item as available in the merged BMBD source only; the live Clover feed is currently unavailable.
