# OOEUF — Phase 5 successor audit
Date: 2026-12-13/14 (America/Toronto)
Status: NOT CERTIFIED 100% LIVE — owner/data/deployment blockers remain.
Scope: read-only verification, competitor review, and evidence journaling. No email, external send, order, payment, purchase, production mutation, merge, or deployment was performed.

## 1. Repository and checkpoint
- Repository: https://github.com/takatakca/OOEUF.CA (public; default branch main).
- PR #2: https://github.com/takatakca/OOEUF.CA/pull/2 remains OPEN, DRAFT, unmerged, mergeable=true at inspection; base main; head clone/pppmtl-structure; head SHA acef5aeb5a9a3ceae19cc73854edd07a38cfa478; 80 commits; 454 changed files.
- PR description claims local tsc/eslint clean, Vitest 288 passed / 14 skipped, Vite build OK; it explicitly says deployment, live verification and Clover writes are not verified.
- GitHub Actions workflow run 49208744865 for this exact head completed SUCCESS. Combined commit status endpoint returned no status entries; workflow success is not deployment proof.
- Main branch root contains COMPANY-INFORMATION.md, LIVE-AUDIT-2026-12-11.md and README.md. Candidate branch contains docs/TASK_QUEUE.md, docs/DEPLOYMENT.md, docs/COMPETITOR-notre-boeuf-de-grace.md.
- Candidate docs/TASK_QUEUE.md is the current blocker register. docs/DEPLOYMENT.md says no deployment performed and requires confirmed Coolify target, PostgreSQL, backup/rollback, branch/store data approval and staged /healthz + non-customer validation checks.

## 2. Claims confirmed / refuted / unresolved
CONFIRMED:
- Public homepage https://ooeuf.ca/ is accessible and crawlable.
- Current indexed homepage snapshot lists 193 menu items, 17 categories, pickup and delivery subject to availability, locations NDG and Saint-Léonard, phone (450) 999-4999, and hours 11:00–23:00 for both.
- Current page shows NDG 6280 Av. Somerled, Montréal QC H3X 2B6 and Saint-Léonard 5839 rue Jean-Talon E, Montréal QC H1S 1M4. This aligns with candidate BRAND.md and canonical brand data.
- Homepage says OOEUF Rewards is in preparation and no points are currently accrued; online gift-card purchase is not yet available; app preview is labelled demo content; support CTA says “Appeler BMBD”.
- Candidate TASK_QUEUE still identifies owner decisions on logo/photos, approved menu v3, Clover item/store approval, third-party listings, Hochelaga scope/postal-code issue, branch-specific ordering and production deployment.
- Candidate src/config/brands.ts uses NDG and Saint-Léonard canonical addresses/hours; Hochelaga hours are null. Shared Clover URL default is https://www.clover.com/online-ordering/6280; code comments state Saint-Léonard has no Clover ordering and links must be location-specific.
- Competitor analysis exists in docs/COMPETITOR-notre-boeuf-de-grace.md and includes 2026-12-13 refresh.

REFUTED OR SUPERSEDED BY CURRENT PUBLIC SNAPSHOT:
- 2026-12-11 LIVE-AUDIT said current homepage displayed Montréal-Nord / 6241 boul. Léger / H1G 6K8 and phone +1 514-458-4587. Current homepage crawl now displays NDG / 6280 Av. Somerled / H3X 2B6 and (450) 999-4999. The older audit is stale on these homepage fields; it must not be treated as current public state.
- Old claim that live site only had 2 locations but public PPP source had 3: current homepage currently lists NDG and Saint-Léonard only. Hochelaga remains in repository/company information and candidate data with unapproved hours; whether it should be a public OOEUF branch is unresolved.
- The old 12-item candidate menu vs 193-item live catalogue remains a real unresolved mismatch; no evidence establishes which is the approved current commercial menu.

UNRESOLVED / NOT PROVEN:
- Deployed commit SHA, artifact provenance, Coolify application configuration/permissions, production PostgreSQL health/schema/tenant isolation, backup restore and rollback rehearsal.
- /healthz, /api/mobile/v1/catalog, /api/mobile/v1/orders/check live API verification. Public inspector could not retrieve these endpoints. /terms and /privacy also could not be retrieved; inaccessible responses do not prove absence, but candidate task queue says approved customer-facing legal texts/routes are missing.
- Actual Clover selected store, merchant identity, menu and checkout path. Clover's public page requires JavaScript. No Clover write, order, checkout, payment or webhook was attempted.
- Branch-specific pickup/delivery merchant mapping and availability for NDG and Saint-Léonard; DoorDash/Uber destinations have previously shown inactive, unavailable or virtual-brand conflicts in the 12/11 audit and task queue. Recheck through authorized merchant accounts is outstanding.
- Confirmed official logo and real item photos; 12 product-photo matches remain unapproved; social accounts, Google rating, Skip/Birdeye and Hochelaga postal code remain unresolved.
- Approved customer terms/privacy and legal review for address/map provider disclosure remain blockers.
- Drive source OOEUF-RECHERCHE-UI.txt found by exact-title search was last modified 2026-11-05 and contains Gmail UI capture/search text, not an OOEUF project status note. It is not reliable project evidence. This Phase 5 report is the fresh Drive journal.

## 3. Competitor comparison
| Capability | OOEUF current public snapshot | Allô mon Coco | L’Oeufrier | Notre-Boeuf-de-Grâce |
|---|---|---|---|---|
| Positioning | Breakfast-led hero + broad 193-item snack/meal catalogue | Breakfast/brunch-led | Breakfast, lunch, brunch | Brunch + burgers/comfort food |
| Locations | 2 currently shown | 49+ locations stated by brand | Broad Quebec network | 15 addresses in prior review |
| Ordering | Pickup/delivery subject to availability; store mapping not fully verified | Online takeout/delivery, site + marketplaces | Online ordering | Direct order.online + marketplaces |
| Menu clarity | 17 broad categories; breakfast category not clearly first-class | Signature brunch, eggs, waffles, wellness, lunch, kids | Separate breakfast/lunch/kids/beverages/early-bird menus | Menu and brunch offer |
| Kids / nutrition | Not verified/approved | Kids menu; nutrition/allergen info | Kids menu | Not found in prior review |
| Gift cards | Online purchase not available | Physical + electronic | Gift cards | Purchase + balance check |
| Loyalty | Rewards marked in preparation; no points accrue | Not found in prior review | Loyalty points | Not found in prior review |
| Ratings / social | Public rating and official social links not confirmed | Social/newsletter present | Social links present | 4.2 Google (2000+ as of 2026-12-01 per prior source) |
Sources: https://allomoncoco.com/en/frequently-asked-questions/ ; https://www.loeufrier.ca/ ; https://www.loeufrier.ca/pages/emplacements ; https://notreboeufdegrace.ca/ ; current OOEUF homepage https://ooeuf.ca/. NBDG rating is dated historical context, not a live rating check.

## 4. Prioritized work and release gates
P0 — Owner decisions required; no safe autonomous change:
1. Confirm canonical public branch list (NDG, Saint-Léonard; whether Hochelaga is in scope), branch identity, addresses, phone, hours and merchant IDs. Current homepage NDG/SL content is consistent with BRAND.md; older audit is stale.
2. Approve one menu proposition/master menu v3 and resolve 193-item live catalogue vs 12-item candidate mapping. Do not hide/reprice items without approval.
3. Confirm branch-specific Clover/Uber Eats/DoorDash destinations and availability; ensure no shared or wrong-store checkout. Do not create Clover items or change merchant settings.
4. Supply/approve logo and real item photos; confirm official social accounts and listing IDs.
5. Provide approved customer Terms/Privacy text and provider-disclosure/legal approval.
P0 — Deployment operator access and evidence:
6. Confirm Coolify target and authorized operator, production PostgreSQL, secret injection, isolated staging, backup reference + successful restore, and reversible rollback.
7. Run documented non-customer release checks on staging: exact SHA /healthz; catalog; POST /api/mobile/v1/orders/check with {} expecting valid:false and menu_changed; read-only DB/schema/tenant checks. Only after separate release approval, deploy and repeat live. Never call /place, checkout, payment or dispatch in this audit.
P1 — After P0:
8. Make breakfast a clear menu category or accurately reposition the brand; separate all-day/late-night offer if owner approves.
9. Correct “Appeler BMBD” routing after identifying intended support owner.
10. Complete location SEO/schema/sitemap/robots, FR/EN/ES legal routes, accessibility/mobile and measured Core Web Vitals.
11. Add ratings/social links, kids/allergen information, loyalty promotion only after verified data/program approval.

## 5. Live evidence captured
- Homepage: https://ooeuf.ca/ — crawl returned current public content including 193 items / 17 categories, two branch blocks, phone and hours; no deployed SHA exposed.
- API probes attempted via public inspector: https://ooeuf.ca/healthz ; https://ooeuf.ca/api/mobile/v1/catalog ; https://ooeuf.ca/terms ; https://ooeuf.ca/privacy . Inspector returned inaccessible/internal error for all four; these are NOT counted as passing or proof of absence.
- PR: https://github.com/takatakca/OOEUF.CA/pull/2
- Candidate task queue: https://github.com/takatakca/OOEUF.CA/blob/clone/pppmtl-structure/docs/TASK_QUEUE.md
- Candidate deployment procedure: https://github.com/takatakca/OOEUF.CA/blob/clone/pppmtl-structure/docs/DEPLOYMENT.md
- Competitor report: https://github.com/takatakca/OOEUF.CA/blob/clone/pppmtl-structure/docs/COMPETITOR-notre-boeuf-de-grace.md
- CI run: https://github.com/takatakca/OOEUF.CA/actions/runs/49208744865

## 6. Final decision
NO-GO for 100% LIVE certification. The website is publicly accessible and the candidate CI workflow succeeded, but PR #2 is unmerged, deployment identity and production DB are unproven, and essential menu/merchant/legal/brand decisions remain. No code, production data, merchant account, order, payment, or external communication was changed. Continue only after the listed owner/operator blockers are resolved; then repeat each acceptance check and record exact timestamps, HTTP responses, SHA, database evidence and rollback reference.

## Journal write verification — 2026-12-14 04:15 UTC
- This Phase 5 report was committed to the PR branch in commit 4d6eec5e1e5cbf29fa39d7a2c29754736a6939cd and read back successfully (blob ab3ee4e041f0332425c4ab7a6030189b223f1ce3).
- After the documentation commit, PR #2 head is now 4d6eec5e1e5cbf29fa39d7a2c29754736a6939cd; it remains open, draft=true, merged=false. The prior CI run 49208744865 was for the preceding code/doc head acef5aeb5a9a3ceae19cc73854edd07a38cfa478, not this new documentation-only head. No new CI run was triggered or claimed.
- Drive journal created at https://docs.google.com/document/d/1X2dVWRPWmTm6vubHNw9KtewwUUuztka4U86eAD_GK5E/edit and read back successfully.


## Successeur — vérification du 2026-12-14 04:16 UTC (2026-12-13 ~23:16 HNE) — BLOQUÉ / NON FINALISÉ LIVE

- GitHub vérifié : PR #2 OPEN / DRAFT / UNMERGED; branche `clone/pppmtl-structure`, HEAD `413a19636c380cf12f539fc807bcf191cc82f19e`; `main` = `1d12d0b73f9d42d66493e1827f8a72277ba74654`.
- CI exacte du HEAD `413a19636c380cf12f539fc807bcf191cc82f19e` : run [49210979768](https://github.com/takatakca/OOEUF.CA/actions/runs/49210979768) COMPLETED / SUCCESS, 2/2 jobs. Build Nitro, TypeScript, ESLint et tests applicatifs/sécurité/commande/marque/intégrations SUCCESS; migrations PostgreSQL, rôle limité, isolation tenant, paiements atomiques, leases et commandes durables/dispatch SUCCESS en CI. CI ≠ preuve de PostgreSQL production ou déploiement.
- Diff depuis le dernier HEAD applicatif `acef5aeb5a9a3ceae19cc73854edd07a38cfa478` : 2 commits, uniquement `docs/PHASE-5-OOEUF-2026-12-14.md`; aucun code applicatif nouveau. Comparaison `main...clone/pppmtl-structure` : DIVERGED, 82 ahead / 1 behind, merge-base `951a289e70a2dac824338b0ed9d4fe3630d5bef5`. Aucune synchronisation, fusion ou rebase.
- Lecture publique actuelle de [ooeuf.ca](https://ooeuf.ca/) : 193 articles / 17 catégories; mélange déjeuner/casse-croûte; cueillette/livraison directes annoncées pour NDG; deux emplacements affichés; Rewards non actif, achat de cartes-cadeaux en ligne indisponible, aperçu d'application marqué démo; libellé public « Appeler BMBD » toujours visible. `/menu` et `/healthz` non accessibles au lecteur web lors de ce contrôle : aucun statut HTTP d'origine, SHA de production, digest, santé PostgreSQL ou commande LIVE affirmé.
- Concurrence vérifiée sur sites officiels : [Notre-Boeuf-de-Grâce](https://www.notreboeufdegrace.ca/fr/notre-menu) sélectionne le restaurant avant le menu; [L’Oeufrier](https://www.loeufrier.ca/pages/emplacements) distingue déjeuner, dîner, enfants, boissons et lève-tôt, avec localisateur et commande en ligne. Pistes OOEUF documentées : taxonomie claire par catégorie/moment de consommation, menu/CTA propre à chaque succursale, ne montrer que les services réellement actifs. Aucune copie de contenu concurrent ni changement d'offre.
- Canva : nouvel essai de lecture des aperçus Big Matt et logo; Canva a renvoyé des URL temporaires seulement, sans octets d'image. Aucun visuel examiné ni approuvé : matrice inchangée, 0/12 photos certifiées et 0/3 pages logo certifiées.
- Aucun nouvel accord propriétaire de menu/positionnement ou approbation d'assets/juridique repéré dans les pièces de projet récentes consultées. Restent : choix explicite de proposition et master-menu v3 (articles, prix, variantes, combos, prix/canaux et disponibilité par lieu); identité, heures, contact et périmètre des lieux; logo/photos/droits; mappings marchands Clover/Food Hub/Uber Eats/DoorDash/Skip; textes consommateurs FR/EN et validation juridique/confidentialité; cible Coolify/PostgreSQL, opérateur, secrets injectés par l'opérateur, sauvegarde/restauration isolée, rollback, workers, digest et staging; QA navigateur et preuve indépendante `/healthz` + SHA attendu et validation serveur non transactionnelle.
- Restrictions : aucun courriel/brouillon, achat, paiement, commande, écriture Clover, donnée client, DNS, Coolify, base ou secret modifié; aucun merge, déploiement ou envoi externe. Verdict : NO-GO pour certification 100 % LIVE.
- Prochaine étape exacte : Matt approuve explicitement le positionnement et le menu maître v3 avec prix/options/disponibilités par canal et succursale; l'opérateur autorisé fournit la cible Coolify/PostgreSQL et le plan de récupération. Ensuite seulement, alignement source, staging isolé, QA et revue avant toute autorisation distincte de release.
