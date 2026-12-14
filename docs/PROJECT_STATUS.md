## 2026-12-14 — OOEUF NDG refill successor: second-pass verification

- Main SHA 1d12d0b73f9d42d66493e1827f8a72277ba74654; PR #2 OPEN/DRAFT/UNMERGED; branche candidate clone/pppmtl-structure HEAD 13b15770c4801cdb8c294e6b16deffb253c160b5 avant ces notes.
- Exact-head Actions 49301195338 SUCCESS 2/2; Nitro/TS/lint/tests et PostgreSQL isolé verts. Aucun artefact ni workflow deploy; CI n’est pas preuve de production.
- Home OOEUF: NDG 6280 av. Somerled H3X 2B6, 450-999-4999, 11–23, compteur 193; /menu 17 catégories / 196 produits. Incohérence 193/196 maintenue.
- Uber Eats NDG H4B 2V5 / 16:30–03:15 vs master/home H3X 2B6 / 11–23; disponibilité selon adresse. DoorDash 34525477 inactif malgré le lien.
- PPP page marque NDG 16–03; carte, /locations et /track gardent des restes BMBD. Portes d’approbation owner/SEO.
- GET Clover historiquement 503, corps `Live Clover menu unavailable`; lecteur actuel inaccessible, pas une preuve de 503 Coolify. Diagnostic opérateur GET nécessaire.
- Drive indisponible ici: aucun connecteur exposé, recherche/listing Library vide; statut antérieur `DISABLED_BY_ADMIN / NOT_AVAILABLE`, `installed=false`; aucune synchronisation revendiquée.
- Restant: décisions owner menu/lieux/téléphone/heures/canonical/legal/providers; preuves Clover IDs/collections; Coolify target/topology, PostgreSQL, backup/restore/rollback, staging et SHA+digest; SEO live, sécurité live, accessibilité et performances complètes.
- NON FINALISÉ / NO-GO LIVE. Aucun changement app/production/Coolify/Clover/provider/DB/DNS/secret/commande/paiement/email/deploy.

---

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


## 2026-12-14 — Successeur OOEUF NDG 9/15 — checkpoint courant (lecture seule)

Rapport complet : [docs/OOEUF-NDG-SUCCESSOR-READONLY-2026-12-14.md](OOEUF-NDG-SUCCESSOR-READONLY-2026-12-14.md). File priorisée : [docs/TASK_QUEUE.md](TASK_QUEUE.md).

- Baseline vérifiée avant notes : branche `clone/pppmtl-structure`, PR #2 OPEN/DRAFT/UNMERGED, HEAD `5b604a8f0c067e6d25da4526bdd27f9b064b7914`; main `1d12d0b73f9d42d66493e1827f8a72277ba74654`; comparaison DIVERGED 154 ahead / 1 behind.
- CI au SHA exact : run `49294399267`, COMPLETED/SUCCESS 2/2; tests/build et job PostgreSQL verts; aucun artifact. Pas de workflow CD, aucun Dockerfile/compose, donc pas de preuve de déploiement ou de release artifact.
- Vitrine lue aujourd'hui : 193 au compteur accueil; menu public 17 catégories / 196 produits. Deux lieux affichés (NDG et Saint-Léonard), NDG 6280 Av Somerled H3X 2B6, téléphone 450-999-4999, 11 h–23 h; page support « Appeler BMBD », pages /locations et /track encore BMBD/Bin Molle & Bin Dure.
- Uber Eats NDG affiche H4B 2V5 et 16:30–03:15; livraison non disponible à la lecture, l'éligibilité dépend de l'adresse. DoorDash 34525477 affiche « OOeuf n'est pas actif » alors que le lien homepage reste visible. Aucun compte marchand ni commande touché.
- Clover : route publique documentée HTTP 503 / `Live Clover menu unavailable` à 09:13 UTC; le lecteur ne permet pas de relire la route machine dans cette passe. La réponse n'identifie pas la collection/config fautive. L'architecture partagée et le health `service=bmbd` ne prouvent pas le SHA OOEUF candidat.
- Les routes légales / mobile ont des notes antérieures de 404 / contenu MontrealHub/BMBD; la relecture directe actuelle échoue côté inspecteur. Les brouillons candidats restent noindex / non approuvés.
- Candidat source : headers sécurité partiels, balises SEO et routes robots/sitemap dans le code; focus-visible/reduced-motion et ARIA/alt présents. Aucun en-tête live, test d'accessibilité complet, mesure Lighthouse/PageSpeed ou Core Web Vitals fourni.
- Dossier Drive non consulté depuis ce workspace : aucun connecteur Drive disponible ici; recherche Library sans résultat. Aucun sync revendiqué.

**État : NON FINALISÉ / NO-GO LIVE.** Les décisions de Matt sur menu/branches/canoniques/plateformes/légal et les preuves opérateur Clover/Coolify/PostgreSQL/restore/rollback restent des portes obligatoires. Ne pas fusionner, déployer ou modifier de données sur la seule base de CI.

Sécurité : aucun code applicatif changé; aucune écriture production/Coolify/Clover/merchant/DB/DNS; pas de secret, panier, commande, paiement, achat, email, merge, rebase, reset ou déconnexion; `inntime.ca` intact.


## 2026-12-14 ~15:15 HNE — delta-check Claude (Opus 5.5) : site / CI / TXT Merchant Center

- Trois passes en lecture seule, identiques (13:55, 14:07 et 20:07 UTC). Production inchangée : runtime partagé BMBD `2d547be` sur apex/www/alias ; Clover HTTP 503 `Live Clover menu unavailable` ; `/terms` et `/privacy` 404 ; restes BMBD (« Appeler BMBD », titres `/locations`, `/track`, `/checkout`, itinéraire Maps, pages légales MontrealHub, lieu API « BMBD NDG ») ; accueil 193 / menu 196.
- CI exact-head verte sur toute la série `13b1577` → `3542e7d` ; aucun déploiement.
- Aperçu local de BMBD `main` `3078b9a` pour ooeuf.ca : une publication réglerait « Appeler OOEUF », les titres OOEUF et l'écart 193/196 ; resteraient l'itinéraire Maps, DoorDash 34525477, le légal, le sitemap, le lieu API et le titre de `/menu`.
- TXT `google-site-verification` d'ooeuf.ca absent : revendication Merchant Center 5881528797 / Search Console bloquée (geste Matt ; valeur prête dans le paquet BIZDEV du 14 déc. 08:55).
- NON FINALISÉ / NO-GO LIVE. Aucun changement applicatif, production, Clover, DNS, DB, secret ; aucun courriel, achat, reset.
