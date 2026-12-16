# Task queue (blockers need Matt)

1. Official logo (SVG/PNG) — typographic mark in place.
2. Real O’oeuf photos — PPP stock photos in src/assets were replaced by neutral placeholders (2026-12-09); the 12 remaining Clover item photos need Matt’s confirmation that they are O’oeuf’s; real photos still to supply.
3. Clover: items must be created/approved by Matt (no external write was made). Breakfast and Nutrition Shake prices come from the old WooCommerce menu, not v3 — hidden.
4. Unknown: O’oeuf social accounts, Google rating, Skip/Birdeye links.
5. Hochelaga postal code conflict (H1W 2E6 vs H1W 3E4) — Matt to confirm.
6. Public pppmtl repo tracks invoice emails (QUADRO-HOLDING, 412 files) — not copied here; Matt to decide on that repo.
7. Deploy on Coolify (PostgreSQL only), set env from .env.example, verify /healthz commit and an order path live.
8. Competitor analysis (Notre-Boeuf-de-Grâce): DONE 2026-12-10, see docs/COMPETITOR-notre-boeuf-de-grace.md; its follow-ups wait on Matt (rating, socials, menu labels).

9. Uber Eats listing "O'OEUFS EXPRESS (NDG)" (linked from the site) shows hours 16:30–3:15, postal code H4B 2V5 and "Delivery unavailable" (read 2026-12-10). Our canonical data is 11 h–23 h and H3X 2B6 (COMPANY-INFORMATION.md). Matt must correct the platform listing or confirm; the site data was not changed. DoorDash/Uber links return 403 to scripted checks, so their availability is unverified.
10. Sibling brands of the shared code base (pizza, shawarma, etc.) are hidden on this site: /marques and /marques/* redirect to the home page, links and sitemap entries removed (2026-12-10).


## 2026-12-10 — Additional blockers from the public-site audit

11. **Resolve the NDG address identity before release.** The current live site location block shows 6241 boul. Léger, Montréal QC H1G 6K8. COMPANY-INFORMATION.md lists that address as the tax-file address, while its restaurant/NDG address and the application source say 6280 av. Somerled, Montréal QC H3X 2B6. The public page title also says Montréal-Nord. Matt must confirm the exact customer-facing location identity and correct address; do not publish the tax address as a restaurant by inference.
12. **Resolve O'oeuf brand/menu positioning.** The live public home page advertises breakfast, but the live catalogue contains broad mixed categories (pizza, chicken/wings, pita, tacos, pasta, desserts, etc.). The PR source is a 12-item burgers/hot-dogs/poutine menu. Matt must confirm the intended brand proposition and approve the master-menu v3 mapping before changing production data or wording.
13. **Resolve customer contact and hours.** Live page labels +1 514-458-4587 as telephone and +1 450-999-4999 as WhatsApp; BRAND.md and COMPANY-INFORMATION.md require +1 450-999-4999 as the restaurant phone. Uber Eats NDG currently displays delivery unavailable, postal H4B 2V5 and hours 16:30–03:15, against canonical H3X 2B6 / 11:00–23:00. Matt must confirm the correct direct voice number, actual hours and any provider listing corrections.
14. **DoorDash NDG:** public site linked store 34525477, whose official DoorDash page says OOeuf is not active. The PR source now marks this destination inactive and a regression test enforces it; production still shows its prior state until a separately approved release. Confirm/reactivate the correct store before re-enabling any link.
15. **Release prerequisites:** the repo does not contain verified Coolify production access/configuration or a documented rollback procedure. Production PostgreSQL, /healthz expected commit, and a controlled non-customer server-side order path remain unverified. Do not merge/deploy until Matt supplies the exact environment and a safe rollback path.
16. **Brand assets and integrations:** logo and 12 product-photo Canva matches remain textual only (0/12 visually inspected or approved; 0/3 logo pages inspected). No Clover v3 owner approval, verified Saint-Léonard Clover merchant mapping, active DoorDash store, confirmed social/rating/Skip/Birdeye data, or Hochelaga postal-code resolution. Keep unconfirmed values hidden.

## 2026-12-10 — Follow-up after the storefront fixes

- **Photos (2, 16).** The [repository review](OOEUF-PHOTO-REVIEW.md) lists the 12 files, IDs and points to verify. Reconcile the parallel Canva examination with the existing matrix before opening any unreviewed originals. Stop on authentication. Keep approvals and the logo choice separate.
- **Menu (3, 12).** Obtain the approved OOEuf v3 menu and clarify the onion-ring TRIO/COMBO options and the direct-pickup price rule. Keep the published site’s breakfast catalogue and the PR’s snack menu distinct until the owner decides. Confirm whether the shared MontrealHub directory remains in scope for this domain.
- **Stores (9, 11, 13, 14, 16).** Confirm restaurant identity, hours, phone, platforms and location-specific merchant IDs. The PR now blocks direct orders for Saint-Léonard. Do not reuse NDG credentials, checkout or URLs. The public contact conflicts, Hochelaga scope and unverified listings are unresolved.
- **Deployment (7, 15).** [Procedure drafted](DEPLOYMENT.md) and local checks performed. Target, recovery rehearsal, isolated staging, production PostgreSQL, deployed SHA and operational evidence remain outstanding. No release authorized here.

17. **Customer-facing legal pages (/terms and /privacy).** On candidate HEAD 8969c1f40d104db0ec1b6c945a109dae0cf2f3b3, repository tree and route directory contain no customer-facing Terms or Privacy routes; the only “terms” path is `src/data/food-terms.ts` (search vocabulary). Targeted Drive search and the OOEUF folder found no approved OOEUF customer privacy policy or consumer terms. `Terms_and_Conditions.pdf` is the SkipTheDishes restaurant-platform contract, not OOEUF customer terms. Matt and a qualified legal reviewer must supply/approve the correct customer-facing texts and data-handling details before implementation/publication. Do not reuse Skip's contract or invent legal claims. After approval, implement FR/EN routes and visible footer links, then verify public routes and content.

18. **Third-party address lookup and map disclosure.** Candidate now sends typed text to Photon/Komoot only after an explicit “Find address suggestions” click; Nominatim reverse lookup remains behind “Use my location” plus browser geolocation permission; Google Maps iframe loads only after an explicit “Show map” click and uses no referrer. Matt/legal reviewer must approve providers, purposes, transfers, retention and final privacy disclosure; do not describe these controls as proof of deployed behavior.


## 2026-12-14 — 195-row Clover crosswalk and public identity audit (read-only)

19. **Clover crosswalk built; no merchant writes.** Added [195-row item mapping](OOEUF-CLOVER-195-ITEM-MAPPING-2026-12-14.csv), [226-group / 872-option modifier registry](OOEUF-CLOVER-MODIFIER-REGISTRY-2026-12-14.csv), and [technical audit](OOEUF-CLOVER-195-TECHNICAL-MAPPING-2026-12-14.md) on the existing PR #2 branch. The 195 rows comprise 192 online-orderable candidates + 3 phone-only display rows. 181 rows have item-level Clover IDs (162 exact titles, 3 combo aliases, 16 sous-marin size variants on 8 base IDs); 11 orderable candidates have no standalone item ID and remain modifier-only / unresolved; 3 are phone-only. Source snapshot is 2026-10-29T10:43:18.540Z (178 items, 226 modifier groups, 872 options), not live Clover evidence.

- **Price arbitration:** 180/181 item-level mappings match the master store price using the recorded snapshot (including 14-inch sous-marin size deltas). Poutine Steak is $7.56 in master vs $9.00 in Clover snapshot (+$1.44). Whole cake modifier totals $58.95 and matches; whole cheesecake modifier totals $66.58 vs master $60.00 (+$6.58). Brochettes appear only as Trio #12 choices (one at $0, two +$3.13), not as standalone $5 items. The seven extras do not have one-to-one item IDs; salad and burger extras are only partially represented, pizza extras have multiple size tiers, and there is no dedicated $4 small-poutine substitution modifier.
- **Stale / excluded inventory:** the old map still contains CLEAN WATER (ID 6W5G1JHJB5P8P, $0.42) and Cheesecake CHOCOLAT CHIPS (ID XKXMJ1EQ0XT9T, $8.25), absent from master v3. Three Chef Bowls remain in the Clover snapshot but are excluded online: S4ER0SF250TRM ($10.99), GK36S0FD949R4 ($8.99), GC1HT080BVSXA ($6.99).
- **Locations:** Clover is scoped to NDG in code, but providerLocationId and cloverMerchantId are null. Saint-Léonard has menuScope not-published. No actual merchant/location ID or per-location item availability is certified.
- **Public live proof:** apex and www /healthz both returned status=ok but service=bmbd, commit 2d547be0f50e200a4da926d0d208ee5696ef772a; GitHub reports no such commit in OOEUF.CA. The homepage says 193 items vs 195 manifest rows; public API generatedAt 2026-12-14T08:12:11.763Z. This does not certify the PR build or Clover production mapping.
- **PR #2 checkpoint before this task-queue update:** open/draft, branch clone/pppmtl-structure, HEAD d6e8f2a11f224a1f879f79ae92b5862d84ebf652; exact-head run 49243609985 was queued. Previous exact-head run 49243392221 succeeded on 40291e9dc2068cc47241e1dd33731045232cb8a2. The task-queue documentation commit will advance HEAD again; recheck exact-head CI after it settles.
- **Competitor check (2026-12-14):** Allô mon Coco's official menu is brunch-led (eggs Benedict, casseroles, waffles, crêpes/pancakes, omelets, light breakfast, kids and lunch); L'Oeufrier's official directory lists 46 Quebec locations including NDG and Saint-Léonard, with breakfast/lunch/kids, gift cards and loyalty; Notre-Boeuf-de-Grâce is burger/fast-casual led with fresh beef and house-made fries/poutine/sauces. See the technical audit for official source links.

**Next actions:** owner approval of menu/prices and the 11 unresolved rows; operator-provided fresh read-only Clover export/API inspection for item/modifier/location IDs; owner/operator diagnosis of the bmbd /healthz identity mismatch; reconcile the public 193 vs manifest 195 count. No merge, deployment, Clover/merchant/catalogue/price write, order or payment. `inntime.ca` untouched.


## 2026-12-14 — vérification destinations publiques NDG (cycle 2)

- Vitrine OOEUF lue le 2026-12-14 : le lien Uber Eats et le lien DoorDash sont tous deux encore visibles.
- Uber Eats « O'OEUFS EXPRESS (NDG) » affiche 6280 Avenue Somerled, postal **H4B 2V5** et heures **16:30–03:15**; la vitrine OOEUF affiche **H3X 2B6** et **11:00–23:00**. Au moment de la lecture, Uber affiche « Livraison non disponible », mais sa FAQ indique que la disponibilité dépend de l'adresse de livraison. Ne pas conclure à une indisponibilité générale ni corriger la fiche sans validation du compte marchand.
- DoorDash store **34525477** affiche « OOeuf n'est pas actif » alors que la vitrine continue de présenter le lien. Le code candidat `src/config/brands.ts` (marque `ppp`) le marque `live: false`; Uber Eats NDG est `live: true`. Le registre candidat masque les canaux non marqués live, ce qui ne prouve pas la version actuellement servie.
- **Blocage / décision requise :** Matt ou l'opérateur commerçant autorisé confirme l'identité de chaque fiche, l'adresse/postal code, les heures et la disponibilité par adresse, puis fournit les IDs marchands et URLs officielles par succursale. Ensuite seulement, corriger le candidat et revalider le rendu public lors d'un déploiement distinct autorisé. Aucun compte marchand consulté, aucun lien modifié, aucune commande/paiement effectués.


## Cycle 4 — current shared LIVE verification and 196-row delta — 2026-12-14

- [x] Re-read latest OOEUF GitHub PR/branch/notes and OOEUF Drive journal before new work. PR #2 remains OPEN/DRAFT/UNMERGED; branch `clone/pppmtl-structure`, HEAD `77f90c191aa45f90281d00640b8fc3815d1df15b`; exact-head CI #49244862033 SUCCESS 2/2. OOEUF repo has only `.github/workflows/ci.yml`, no deployment workflow.
- [x] Recheck public `/healthz` on apex, www and `ooeuf.on2go.ca`: all return `status=ok service=bmbd commit=2d547be0f50e200a4da926d0d208ee5696ef772a`. Verified this SHA is merged BMBD.CA PR #46; BMBD health route intentionally returns service=bmbd. Supersedes earlier “wrong service identity” interpretation.
- [x] Verify current menu delta: homepage 193; `/menu` 17 categories / 196 products; live `/order?category=cat-family-combos` renders service traiteur NOEL $434.88 with Ajouter, Clover ID 7X4NWSHNHSJTM in photo URL. BMBD PR #46 records owner order, store $434.88 / platform $521.86; current menu = 193 commandable + 3 phone-only offers.
- [x] Added current [196-row crosswalk](OOEUF-CLOVER-LIVE-196-ITEM-MAPPING-2026-12-14.csv) and [public route audit](OOEUF-PUBLIC-LIVE-ROUTE-AUDIT-2026-12-14.md). Current rows: 193 orderable candidates + 3 phone-only; 182 Clover item IDs, 11 unresolved standalone items. New catering row is source-verified separately, not attributed to the old Oct 29 snapshot/Drive 198-item master.
- [x] Corrected historical 195-row report price table: 180/181 baseline item mappings match; one Poutine Steak mismatch (+$1.44). Whole-cheesecake modifier discrepancy +$6.58 remains modifier-only.
- [x] Fresh public GET route audit: /terms and /privacy 404; /privacy.html is indexed MontrealHub/BMBD policy; /data-deletion.html claims 30-day deletion through support@takatak.ca (mailbox/SLA not verified); /app-return.html links to montrealhub://orders, unlike candidate callback montrealhub://order/<id>. Live /track and location pages retain BMBD brand labels. No order/cart/checkout/payment interaction performed.
- [x] Confirmed shared service release blocker: BMBD live SHA 2d547 is 64 commits behind BMBD main 240dcb. Main CI #49245846662 SUCCESS 2/2; CD #49245957032 SUCCESS workflow but all production steps SKIPPED (documentation-only). Earlier app CD #49212454408 failed credential check; no token read. BMBD main contains Clover fail-closed changes #59/#60 not proven deployed.
- [x] Coordination: BMBD PR #64 is active TEST-ONLY checkout proof (another thread; no duplicate test work). PR #65 terms shell and #62/#63 metadata are drafts; no approval inferred.
- [ ] Owner/SEO decides canonical host, brand/location copy, current menu and 11 unresolved items, price exceptions and legal facts. Operator/admin provisions app-scoped Coolify credential and executes authorized release with exact-SHA proof. Operator supplies fresh read-only Clover merchant/location inventory. Legal reviewer approves Terms/Privacy and app-return scheme.
- No merge, deployment, purchase, order, payment, email, external send, reset, logout, disconnect, Clover/merchant/catalogue/price mutation or action on inntime.ca.


## Cycle 5 — Clover live-feed and checkout GET — 2026-12-14

- [x] Fresh GET `/api/public/clover-menu` on `ooeuf.on2go.ca` and `ooeuf.ca`: **HTTP 503**, body `Live Clover menu unavailable`. No merchant credentials, server logs or Clover API tokens accessed.
- [x] Source route `src/routes/api/public/clover-menu.ts` returns 503 if `fetchLiveInventory()` cannot obtain all three complete collections: items, modifier_groups and categories. The public response does not disclose which upstream collection/config failed.
- [x] GET `/api/mobile/v1/catalog` returned generatedAt `2026-12-14T09:13:04.890Z`; response extraction was capped at 1,000,000 characters, so full catalogue parity and checkout flags remain unverified.
- [x] GET `/checkout` on apex and alias returned empty-cart state with BMBD metadata; no form/payment control rendered for the empty cart. No click, cart change, POST, order or payment performed.
- [ ] Operator: investigate Clover configuration/upstream items, modifier_groups and categories read-only; supply a fresh authorized export/API result, then prove all three reads return complete 200 collections. Do not write Clover or initiate checkout.
- [ ] Owner/legal/operator gates remain: 11 unmapped items, Poutine Steak +1.44 $, cake modifiers, phone-only offers, location IDs, canonical host, legal approval and app-return deep-link contract.
- No merge, deployment, secret read, email, external send, purchase, order, payment, reset, logout, disconnect or production mutation.


## Cycle 6 — successor fresh LIVE / CI verification — 2026-12-14 ~04:33 EST

- [x] Re-read PR #2 and current branch notes at exact HEAD `c726d8ca73fd97d66fc00a3f7f9533e79ec2b122`; PR remains OPEN/DRAFT/UNMERGED. `main` `1d12d0b73f9d42d66493e1827f8a72277ba74654`; branch DIVERGED, 140 ahead / 1 behind.
- [x] Exact-head Actions run `49252098119` COMPLETED/SUCCESS, 2/2 jobs (quality/build and PostgreSQL isolation). No artifacts; this workflow does not deploy.
- [x] Read-only public GET: apex and ON2GO alias `/healthz` both return `status=ok`, `service=bmbd`, commit `2d547be0f50e200a4da926d0d208ee5696ef772a` (shared BMBD service; not OOEUF candidate SHA).
- [x] Read-only public GET: `/api/public/clover-menu` HTTP 503 on apex and alias. The failing upstream among items, modifier_groups and categories is not exposed; operator read-only diagnosis/export is required.
- [x] Read-only public GET: apex `/terms` and `/privacy` 404; `/privacy.html`, `/data-deletion.html`, `/app-return.html` are MontrealHub/BMBD pages. App-return uses `montrealhub://orders`, unlike candidate `montrealhub://order/<id>`. `/locations`, `/track` and `/checkout` metadata retain BMBD labels.
- [x] Homepage still announces 193 menu items; rewards and online gift-card purchase remain unavailable. No cart, form, order, checkout or payment interaction.
- [ ] Operator: read-only Clover diagnosis and fresh complete items/groups/options/categories export plus merchant/location IDs; no Clover writes.
- [ ] Owner/SEO: approve menu scope, row-level 196 vs 198/195/175 reconciliation, unresolved mappings and price/modifier exceptions, canonical host, location/contact facts and provider links.
- [ ] Owner/legal: approve OOEUF Terms/Privacy/deletion process and support contact/SLA; mobile owner approves app-return scheme/contract.
- [ ] Operator/admin: authorized Coolify app/environment and staging target, isolated PostgreSQL/worker proof, backup/restore/rollback, artifact digest and exact-SHA release proof.
- No merge, deployment, purchase, order, payment, email/external send, secret read, reset, logout, disconnect, production database access, Clover/provider mutation or action on `inntime.ca`.


## Cycle 7 — source-level explanation of public Clover 503 — 2026-12-14 ~04:38 EST

- [x] Read deployed BMBD `api.server.ts` at SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`: missing `CLOVER_API_TOKEN`/`CLOVER_API_KEY` or `CLOVER_MERCHANT_ID` returns null; otherwise any failed `items`, `modifier_groups` or `categories` REST read returns null; public route maps null to 503.
- [x] Compared BMBD main `240dcb32b4be4fa8e0647c3677d8e38b7ad3116d`: 64 commits ahead / 0 behind. Its `api.server.ts` adds bounded, non-secret resource/reason/status events, but this code is not present at the deployed SHA. Do not infer main instrumentation is live.
- [x] Verified BMBD `/admin/integrations` is GET-only and `requireAdmin()` protected; it returns presence booleans/readiness and safe recent event metadata, never secret values. It does not prove the upstream REST endpoints respond.
- [ ] Authorized operator: use an existing admin session to inspect only credential-presence booleans, location mapping and safe event metadata; check authorized server logs and perform read-only GET verification for all three Clover collections. No credential values or writes.
- No login, secret read, Clover API call, merchant write, BMBD code change, deployment or action on BMBD PR #64/#65.


## Cycle 8 — deterministic integrity check of current 196-row crosswalk — 2026-12-14 ~04:46 EST

- [x] Parsed current CSV blob `56058b6f42ad0e913d683a4ff6a2824cc638b4e4`: 196 records / 29 columns.
- [x] 182 rows contain Clover IDs / 174 unique IDs; all 8 duplicate-ID groups are the same submarine item represented as 7-inch and 14-inch rows.
- [x] 14 rows lack standalone item IDs: 3 phone-only + 11 other modifier-only/partial/substitution gaps. Status totals: 162 exact, 3 alias/combo, 16 base+size modifier, 3 phone-only, 11 other gaps, 1 BMBD-source-only catering row.
- [x] `clover_merchant_id` and `clover_location_id` are blank on all 196 rows. The only live timestamp is the catering row from BMBD shared source; it is not a Clover-live proof.
- [x] Non-zero store-price variances: Poutine Steak +$1.44; whole cheesecake +$6.58 (modifier-only). No price or row changed.
- [ ] Operator supplies authorized read-only Clover merchant/location export; owner approves the unresolved 11 rows, three phone-only rows and both price exceptions.
- No Clover write, data mutation, order, payment, merge, deployment or external message.


## 2026-12-14 — Successeur OOEUF NDG 9/15 (13 cycles indépendants, lecture seule)

Rapport détaillé : [OOEUF-NDG-SUCCESSOR-READONLY-2026-12-14.md](OOEUF-NDG-SUCCESSOR-READONLY-2026-12-14.md).

- PR #2 demeure OPEN / DRAFT / UNMERGED; HEAD applicatif vérifié avant documentation : `5b604a8f0c067e6d25da4526bdd27f9b064b7914`; `main` : `1d12d0b73f9d42d66493e1827f8a72277ba74654`; compare DIVERGED 154 ahead / 1 behind. Run exact SHA `49294399267` SUCCESS 2/2; aucun artefact; CI seulement.
- Issues ouvertes : la seule entrée est PR #2; zéro issue distincte. La PR #43 n'a pas été trouvée dans ce dépôt.
- Vitrine : accueil 193 articles; `/menu` 17 catégories / 196 produits; horaires NDG et SL 11 h–23 h; NDG 6280 av. Somerled H3X 2B6, téléphone 450-999-4999. Rewards et achat de cartes-cadeaux en ligne non actifs; CTA « Appeler BMBD ».
- Plateformes : Uber Eats NDG H4B 2V5 / 16:30–03:15, « Livraison non disponible » à la lecture mais disponibilité adresse-dépendante; DoorDash 34525477 affiche « OOeuf n'est pas actif » alors que le lien demeure sur le site. Aucun compte marchand modifié.
- Identité publique : titres `/locations` et `/track` encore Bin Molle & Bin Dure; suivi BMBD Direct; carte Google Maps NDG libellée Bin Molle & Bin Dure. À résoudre après décision Matt/SEO.
- Clover : dernier GET consigné dans l'audit de routes à 09:13 UTC = HTTP 503, corps exact `Live Clover menu unavailable`; nouvelle lecture directe impossible via l'inspecteur. Ce n'est pas une preuve de 503 Coolify. Opérateur autorisé : diagnostics GET / export des collections items, modifier_groups, categories, présence booléenne des variables et mapping merchant/location sans exposer de secret.
- SEO / legal / mobile : `/terms` et `/privacy` précédemment notés 404; pages privacy/deletion/app-return publiques antérieurement notées MontrealHub/BMBD; la relecture directe actuelle est inaccessible. Les brouillons du candidat restent explicitement noindex et non approuvés. Décision du propriétaire/legal requise.
- Candidat source : seul workflow `.github/workflows/ci.yml`; aucun workflow de déploiement, Dockerfile ou compose. Notes du candidat seulement; rien ne prouve la mise en production.
- Sécurité/accessibilité/performance : code candidat contient nosniff, referrer-policy, SAMEORIGIN, CSP limitée à frame-ancestors, no-store/noindex sur routes privées; CSS focus-visible et prefers-reduced-motion, contrôles ARIA/alt. Aucun test live d'en-têtes, axe/WAVE, clavier/lecteur d'écran, Lighthouse ou LCP/INP/CLS; non certifié.

**À faire — aucun changement autorisé par cette note :**
1. Matt tranche menu maître, périmètre succursales, offres téléphone, prix/modificateurs et incohérences 12 / 198 / 195 / 196 / 193.
2. Matt/SEO confirme hôte canonique, identité/horaires/contacts, carte et copies des pages locations/track/support.
3. Opérateur marchand fournit un export Clover fresh read-only, IDs merchant/location, disponibilités et réponse détaillée aux trois collections; aucun secret, aucune écriture.
4. Opérateur/admin fournit cible Coolify, topologie, SHA + digest, PostgreSQL, sauvegarde/restauration, rollback et staging isolé; pas de déploiement dans ce cycle.
5. Matt/merchant confirme l'état et la correspondance Uber Eats / DoorDash avant correction des liens; pas de modification de fiche ou d'URL.
6. Propriétaire + réviseur qualifié approuvent Terms, Privacy, suppression et schéma app-return avant publication.
7. Après décisions : logo/photos validés, réseaux/rating/Skip/Birdeye confirmés; audits accessibilité et performances réels.

Aucune commande, panier, paiement, achat, email, merge, rebase, deployment, écriture Clover/merchant, Coolify, DB, DNS, secret ou action sur `inntime.ca` n'a été effectué. Drive n'a pas été synchronisé : aucun connecteur Drive disponible dans cette session et recherche Library sans résultat.

## 2026-12-14 — refill successor second-pass additions (18 read-only cycles)

**État observé avant cette mise à jour documentaire:**
- PR #2 OPEN/DRAFT/UNMERGED; HEAD exact 13b15770c4801cdb8c294e6b16deffb253c160b5; main 1d12d0b73f9d42d66493e1827f8a72277ba74654; diverged 160 ahead / 1 behind.
- Actions run 49301195338, SHA exact, COMPLETED/SUCCESS 2/2; jobs 151693959617 et 151693960159, toutes étapes succès; aucun artefact ou workflow deploy.
- Home: 6280 av. Somerled H3X 2B6, 450-999-4999, 11–23, compteur 193; /menu 17 catégories / 196. Uber H4B 2V5 / 16:30–03:15; DoorDash 34525477 inactif malgré le lien.
- PPP page NDG 16–03 contredit master/home 11–23. Carte / locations / track ont encore labels BMBD. Pas de correction par déduction.
- Source security: HMAC receipt/header helper; webhook replay process-local. Aucun live header, pen test, ou test a11y/performance complet.
- GET public Clover antérieur: HTTP 503, corps exact `Live Clover menu unavailable`; lecteur actuel `URL https://ooeuf.ca/api/public/clover-menu is not accessible via this tool.`. Ce n’est pas un échec Coolify confirmé. PARK jusqu’au diagnostic autorisé.
- Google Drive non accessible ici; statut déjà consigné `DISABLED_BY_ADMIN / NOT_AVAILABLE`, `installed=false`; pas de sync.

**Décisions requises, dans l’ordre; aucune autorisation implicite:**
1. Matt approuve proposition/menu et réconciliation 12 / 175 / 193 / 195 / 196 / 198, IDs Clover, modificateurs, écarts de prix et offres téléphone.
2. Matt confirme succursales, adresse/téléphone/heures NDG, host ooeuf.ca vs alias, et incohérence de l’horaire 16–03 sur la page PPP.
3. Opérateur marchand fournit lecture seule Clover fraîche pour items, modifier_groups, categories, IDs merchant/location et disponibilité; aucun secret ni write.
4. Matt/opérateur confirme identité/adresse/postal code/heures/disponibilité Uber par adresse et propriété/inactivité DoorDash 34525477.
5. Réviseur juridique approuve Terms/Privacy, rétention/suppression/SLA et contrat app-return.
6. Opérateur/admin Coolify fournit app/env/topologie, GET /healthz 200 non transactionnel avec SHA 40 caractères et digest indépendant, PostgreSQL, backup, restore/rollback isolés et staging. Pas de déploiement sans accord séparé.
7. Après décisions, SEO vérifie canonical/robots/sitemap/schema/NAP et retire branding BMBD seulement avec accord; mener tests clavier/lecteur écran/contraste, appareils et LCP/INP/CLS.

Aucune tâche ci-dessus n’est autorisée par cette file. Aucun write applicatif/provider/production, achat, commande, paiement, secret, restart Coolify, deploy, deletion, email, merge ou travail sur un autre projet.


## 2026-12-14 ~15:15 HNE — delta-check Claude : portes précisées

**Ajout (manquait) — porte 0 : TXT Merchant Center / Search Console d'`ooeuf.ca` (geste Matt).** Absent aux trois passes (13:57, 14:07 et 20:07 UTC ; DNS Google + Cloudflare). Valeur exacte, séquence et retour arrière : Drive « 2026-12-14 08-55 — BIZDEV — PAQUET D'EXÉCUTION PROPRIÉTAIRE », section A ; ne jamais générer d'autre jeton. En bref : Mochahost (Zone Editor, TXT sur `@`, TTL 600, ne rien supprimer) → Search Console (compte `ooeuf.ca@gmail.com`) : VÉRIFIER → Merchant Center 5881528797 : revendiquer le site. Un agent peut ensuite revérifier la propagation (dns.google, Cloudflare).

**Précision — porte de publication (Matt + administrateur).** La production d'ooeuf.ca est le runtime partagé BMBD.CA (`2d547be`). Publier BMBD `main` (aperçu local `3078b9a`) corrige « Appeler BMBD », les titres `/locations`, `/locations/ndg`, `/locations/saint-leonard`, `/track`, `/checkout` et l'écart 193/196. Prérequis consignés par les fils Po Poulet / BMBD : secret Actions de déploiement configuré par l'administrateur, autorisation de Matt, preuve exact-SHA sur les hôtes.

**Restent après publication — à décider, puis à corriger dans BMBD.CA (pas ici) :** itinéraire Maps libellé « Bin Molle & Bin Dure » (`src/config/business.ts`) ; DoorDash 34525477 marqué `live: true` (`src/config/brands.ts`) alors que la fiche est inactive ; `/terms` et `/privacy` 404, pages légales MontrealHub/BMBD (texte OOEUF approuvé requis, Loi 25) ; sitemap avec `/marques` et `/privacy.html` ; lieu « BMBD NDG » de l'API mobile ; titre anglais de `/menu`.

**Inchangé :** Clover 503 (diagnostic opérateur en lecture seule) ; décisions menu, prix, heures, Uber et canonique ; Coolify, PostgreSQL, backup/restore/rollback, staging ; clôture de la ligne GPT-6 « triage CI 49277526083 » par son auteur. Aucune tâche autorisée par cette note.


## 2026-12-16 — reste exact pour un ooeuf.ca 100 % LIVE (tout passe par Matt)

1. **TXT Merchant Center / Search Console d'`ooeuf.ca`** — geste Matt : Mochahost (TXT sur `@`, TTL 600, ne rien supprimer) → Search Console (`ooeuf.ca@gmail.com`) : VÉRIFIER → Merchant Center 5881528797 : revendiquer. Valeur : paquet BIZDEV du 14 déc. 08:55, section A (jeton du 23 oct., ne jamais en générer un autre). Absent au 2026-12-16 13:04 UTC.
2. **Voie de production** — décision Matt (+ administrateur) : (A) garder ooeuf.ca sur le runtime partagé BMBD, déjà à la marque OOEUF ; ou (B) déployer OOEUF.CA `main` en application Coolify autonome. (B) exige d'abord de retirer les fuites PPP relevées le 16 déc. (titres, badge « PPP », pages légales PPP, API « PPP NDG »), puis cible Coolify, PostgreSQL, secrets, sauvegarde/rollback et bascule du domaine.
3. **Autoriser une session à pousser du code** (interdit dans les relances sans envoi ni publication) pour les correctifs de marque, quelle que soit la voie : itinéraire Maps « Bin Molle & Bin Dure », sitemap (`/marques`, `/privacy.html` BMBD), lieu API « BMBD NDG », titre français de `/menu`, lien de confidentialité OOEUF dans le pied de page, bulle d'aide discrète en bas à droite ; publication ensuite par l'administrateur.
4. **Contenus que seul Matt peut fournir ou approuver :** politique de confidentialité OOEUF FR/EN (Loi 25, responsable Pierre Lévesque) et conditions d'utilisation (`/privacy` et `/terms` en 404) ; montant du rabais nouveau client pour le pop-up d'inscription (aucun montant OOEUF dans les notes, ne pas inventer) ; lien DoorDash 34525477 (fiche inactive) : garder ou retirer ; confirmation des 72 adresses (67 affichées, 5 à venir).
5. **Clover** : flux public en 503 sur ooeuf.ca — vérification de la configuration marchande du runtime (jeton, merchant ID, 3 collections) par Matt ou un opérateur qu'il autorise, en lecture seule d'abord.
6. **Inchangé (déjà consigné) :** menu et prix (193 en ligne contre le maître 195/198 ; Poutine Steak ; cheesecake), fiche Uber Eats (H4B 2V5, 16:30–03:15), photos et logo, réseaux sociaux, Skip, Birdeye, code postal d'Hochelaga ; HSTS et Permissions-Policy au proxy (administrateur).
