# OOEUF — 195-item Clover technical crosswalk (read-only)

**Audit date:** 2026-12-14  
**Branch:** `clone/pppmtl-structure`  
**PR:** #2 (open draft; no merge)  
**Candidate HEAD before these documentation-only commits:** `3d7b86a8a8be7d0ddd7c3966e151c73c035eb7a2`  
**Scope:** 195 rows from the 2026-12-14 manifest (192 online-orderable candidates + 3 phone-only display rows). The 3 Chef Bowls marked excluded online are not included in the 195 rows.

## Artifacts

- [195-row item mapping CSV](OOEUF-CLOVER-195-ITEM-MAPPING-2026-12-14.csv)
- [Complete Clover modifier registry CSV](OOEUF-CLOVER-MODIFIER-REGISTRY-2026-12-14.csv) — one row per Clover modifier option; group/option IDs, labels, min/max and snapshot price.
- [Master catalogue v3 source (Google Drive)](https://docs.google.com/document/d/1ge1qSMsteDoOkhwZL5BKeH34U7-dCFww/edit)
- [195/198 manifest](OOEUF-CATALOGUE-198-195-MANIFEST-2026-12-14.md)
- [Clover item map source](../src/config/clover-item-map.ts)
- [Clover inventory snapshot source](../src/data/clover/inventory.snapshot.json)
- [Location integration config](../src/config/integration-locations.ts)

## Evidence and method

- Master menu source: Google Drive document **Catalogue produits maître v3**. The mapping carries the store/pickup price and DoorDash/Uber platform price separately.
- Manifest: 198 total rows; rows 1–195 are in the requested scope. Rows 196–198 are the three Chef Bowls explicitly excluded from online marketing/order flow.
- Clover item map contains 175 site-slot mappings. The snapshot contains 178 Clover items and 226 modifier groups; snapshot timestamp: `2026-10-29T10:43:18.540Z`.
- Matching order: normalized exact French title; then explicit combo alias; then 7-inch/14-inch sous-marin size alias to one Clover base item with its size modifier. No fuzzy match is silently accepted.
- The modifier registry is a complete extract of the 226 snapshot groups and every option in those groups. Prices are historical Clover snapshot cents converted to CAD dollars.
- All item and modifier IDs in these artifacts are read-only references. No Clover API write, merchant change, catalogue edit, price edit, order, payment, or deployment was performed.

## 195-row reconciliation

| Result | Count | Meaning |
|---|---:|---|
| Manifest rows in scope | 195 | 195 requested rows |
| Online-orderable candidates | 192 | Manifest classification |
| Item-level Clover mappings | 181 | 162 exact + 3 combo aliases + 16 sous-marin size variants |
| Rows represented only by modifier candidates / no standalone item | 11 | Brochettes, whole cakes, extras and substitution require arbitration |
| Phone-only display rows | 3 | No Clover item expected |
| Item-level price matches | 180 | Snapshot vs master store price, including size modifier calculation |
| Item-level price mismatches | 1 | Poutine Steak only; see below |

### Price and modifier exceptions

- **Poutine Steak:** master store price $7.56; Clover snapshot base/effective price $9.00; variance **+$1.44**. No change made.
- **Whole cake:** modifier `VGCWJKAKCS26T / W5MSYVKZ4WDH2` adds $50.96 to a $7.99 cake slice = $58.95, matching the master whole-cake price.
- **Whole cheesecake:** modifier `78WHGYVS6KC46 / HMFQK4T7NH4E2` adds $58.33 to an $8.25 cheesecake slice = $66.58; master whole-cheesecake price is $60.00, variance **+$6.58**.
- **Brochettes:** no standalone Clover items found. The only matching options are in Trio #12 modifier group `55YCF2CM617TY`: `J44VDWZ9JGDM2` chicken / `ARMN1RXXB347A` pork at $0.00, and `7PAP9H38YRRDY` / `TQTC2J2TM9WYE` for two at +$3.13. These are not equivalent to the master $5.00 standalone rows.
- **Extras:** no one-to-one standalone item IDs. Candidate groups/options are enumerated in the mapping CSV and full registry. Salad garnish is only partially represented by extra-protein/extra-sauce groups; burger extras have an extra-condiment group but no generic extra-sauce option. Pizza cheese/garnish/meat use multiple size/price-tier groups, not one universal price. Small-poutine substitution has no dedicated $4.00 modifier; only `GZFT2TM31FR66` (size), `7W5VFFJZPTTQW` (small included), `84KS6YZB9MX8A` (medium included), `ZXVVN7PGYJSRA` (large included), `8D1NP4S39KV7G` (two mini included) and `R7GHZXQY7WSFM` (small poutine + drink combo) were found.
- Two historical item-map rows are absent from the master v3: `CLEAN WATER` (Clover ID `6W5G1JHJB5P8P`, snapshot $0.42) and `Cheesecake CHOCOLAT CHIPS` (Clover ID `XKXMJ1EQ0XT9T`, snapshot $8.25). They remain in the old map and must not be treated as approved additions.
- The three excluded Chef Bowls remain in the Clover snapshot but are not in the 195-row scope: Greek salad `S4ER0SF250TRM` ($10.99), Caesar salad `GK36S0FD949R4` ($8.99), regular salad `GC1HT080BVSXA` ($6.99).

## Location mapping — not production-certified

- Code scopes Clover to **NDG** (`CLOVER_LOCATION_SLUGS = ["ndg"]`).
- `providerLocationId` and `cloverMerchantId` are null in `src/config/integration-locations.ts`; no actual Clover merchant/location ID can be populated from repository evidence.
- Saint-Léonard is configured as `menuScope: not-published`; no Clover item availability at Saint-Léonard is established.
- Therefore every row says **NDG candidate only**, with blank Clover location/merchant IDs. Do not reuse NDG credentials or item availability for Saint-Léonard.

## Public production checks — 2026-12-14

- `https://ooeuf.ca/healthz` and `https://www.ooeuf.ca/healthz` both returned `status=ok`, but both identified `service=bmbd` and commit `2d547be0f50e200a4da926d0d208ee5696ef772a`.
- GitHub OOEUF repository lookup for that exact SHA returned **no commit found** (HTTP 422). It is not the PR #2 candidate HEAD `3d7b86a8a8be7d0ddd7c3966e151c73c035eb7a2`. Production service identity/build is therefore **NO-GO / not certified**, despite the endpoint responding.
- Public homepage currently says **193 articles**; the manifest scope is **195 rows**. Difference: 2. Public mobile catalogue API generated at 2026-12-14T08:12:11.763Z; this endpoint response was too large for complete extraction, so no per-item live API crosswalk is claimed.
- This public evidence does not prove the live menu is sourced from this PR branch.

## CI / PR evidence before documentation commits

- PR #2 was open and draft; branch `clone/pppmtl-structure`; HEAD `3d7b86a8a8be7d0ddd7c3966e151c73c035eb7a2`.
- Exact-head workflow run `49239033069` succeeded on that SHA (quality + PostgreSQL jobs).
- Documentation commits below will advance the branch HEAD; exact-head CI must be checked again before any merge-readiness statement.

## Competitor check

- [Allô mon Coco](https://allomoncoco.com/en/menu/) — official menu is strongly breakfast/brunch-led: signature brunch, eggs Benedict, casseroles, waffles, crêpes/pancakes, omelets, light breakfasts, kids and lunch; beverages include coffee/tea, smoothies and specialty drinks.
- [L'Oeufrier](https://www.loeufrier.ca/) — official site offers breakfast, lunch and kids menus plus gift cards and loyalty; its current location page lists **46 Quebec locations**, including NDG and Saint-Léonard.
- [Notre-Boeuf-de-Grâce](https://www.notreboeufdegrace.ca/en/home) — burger-led fast-casual competitor; official positioning emphasizes fresh beef ground daily and house-made fries, poutine gravy, sauces and shakes, with multiple Montreal-area locations.
- Strategic implication: OOEUF's current public site describes a broad 193-item fast-food menu, while its historical brand framing leans breakfast. Resolve the intended proposition before using breakfast-led messaging or treating this mixed catalogue as the approved Oeuf v3 menu.

## Required next actions (no production changes)

1. Owner approves the master menu, price basis, Poutine Steak variance, whole-cheesecake variance, brochette representation and all seven extras.
2. Operator supplies a fresh **read-only** Clover export/API inspection for items, item IDs, modifier groups/options, availability, merchant ID and location ID for each authorized location.
3. Owner/operator resolves why both public `/healthz` endpoints identify `bmbd` and supplies an authorized, read-only production build/route proof for OOEUF.
4. Reconcile the public 193 count to the 195 manifest rows and confirm which two rows are intentionally absent.
5. Only after owner approval: update the candidate mapping and tests. No merge, deployment, Clover write, merchant/catalogue/price change, order or payment is authorized by this audit.

**Safety:** `inntime.ca` untouched. No email/external message, purchase/order, reset, disconnect, merchant mutation, merge or deployment performed.


## Competitor source check — 2026-12-14

- Allô mon Coco official menu: https://allomoncoco.com/en/menu/ (brunch, eggs Benedict, casseroles, waffles, crêpes/pancakes, light breakfasts, omelets, kids, lunch and beverages).
- L'Oeufrier official home and location directory: https://www.loeufrier.ca/ and https://www.loeufrier.ca/en/pages/emplacements (46 Quebec locations; NDG and Saint-Léonard listings; breakfast, lunch, kids, gift cards and loyalty).
- Notre-Boeuf-de-Grâce official home: https://www.notreboeufdegrace.ca/en/home (burger and fast-casual positioning; fresh beef and house-made fries, poutine gravy, sauces and shakes).


## Superseding live-count addendum — 2026-12-14

This document remains the historical **195-row baseline** derived from the Drive 198-item master. Fresh production verification found a newer shared BMBD source commit: [BMBD.CA PR #46 merge commit 2d547be](https://github.com/takatakca/BMBD.CA/commit/2d547be0f50e200a4da926d0d208ee5696ef772a), which adds the owner-ordered Clover item `service traiteur NOEL` (ID `7X4NWSHNHSJTM`, store $434.88, platform $521.86). The item is visible on the live OOEUF Family Combos route with an Ajouter control. Current live menu is 196 total (193 commandable + 3 phone-only promotions), from a 199-row shared master. See [the current 196-row crosswalk](OOEUF-CLOVER-LIVE-196-ITEM-MAPPING-2026-12-14.csv) and [public LIVE route audit](OOEUF-PUBLIC-LIVE-ROUTE-AUDIT-2026-12-14.md).

The earlier statement that `service=bmbd` was an identity mismatch is superseded: this SHA belongs to BMBD.CA and the shared BMBD health route intentionally returns `service:"bmbd"`. The live SHA is nevertheless behind BMBD main; no current-main deployment is proven. The current legal/mobile-return and shared-service blockers are recorded in the public route audit.
