# OOEUF NDG — audit successeur en lecture seule

**Date :** 2026-12-14 (America/Toronto)  
**Périmètre :** O'oeuf NDG uniquement — GitHub `takatakca/OOEUF.CA`, PR #2 et vitrines/routes publiques.  
**Disposition :** **NON FINALISÉ / NO-GO LIVE**.  
**Nature :** contrôles documentaires, GitHub, CI et GET publics. Aucun changement applicatif.

## État de départ et identité du travail

- Dépôt : [takatakca/OOEUF.CA](https://github.com/takatakca/OOEUF.CA), public, branche par défaut `main`.
- `main` lu : `1d12d0b73f9d42d66493e1827f8a72277ba74654`.
- PR #2 : [Clone de pppmtl pour O’oeuf déjeuner (brouillon)](https://github.com/takatakca/OOEUF.CA/pull/2), **OPEN / DRAFT / UNMERGED**; branche `clone/pppmtl-structure`.
- HEAD candidat vérifié avant cette note : `5b604a8f0c067e6d25da4526bdd27f9b064b7914` (`test: align OOEUF catalog checks with reconciled Clover snapshot`, 2026-12-14 13:12:56 UTC).
- Comparaison `main...clone/pppmtl-structure` : **DIVERGED, 154 ahead / 1 behind**, merge-base `951a289e70a2dac824338b0ed9d4fe3630d5bef5`. Ne pas rebase/synchroniser/fusionner par déduction.
- Le claim de ce travail est enregistré en tête de `WORKLOG.md` par le commit documentaire `c2666be338937d0177ae7d0fd5d97b8c28129a59`; il sera clôturé seulement après les notes de relève et la vérification finale.

## Cycles indépendants vérifiés

### Cycle 1 — dépôt et données maîtres
Lecture du README et de `COMPANY-INFORMATION.md` sur `main`. Le master indique O'oeuf NDG au **6280 av. Somerled, Montréal QC H3X 2B6**, téléphone restaurant **+1 450-999-4999**, heures générales **11 h–23 h**. Le **6241 boul. Léger** est une adresse au dossier fiscal, pas l'adresse restaurant NDG. La note master dit de stopper et demander à Matt en cas de conflit de faits.  
Preuves : [README](https://github.com/takatakca/OOEUF.CA/blob/main/README.md), [COMPANY-INFORMATION.md](https://github.com/takatakca/OOEUF.CA/blob/main/COMPANY-INFORMATION.md).

### Cycle 2 — branche et relations Git
Vérification des références `main`, HEAD PR #2 et du compare GitHub. La branche candidate est divergente (154 ahead / 1 behind); aucune tentative de merge, rebase ou synchronisation. Le SHA PR est distinct du `main` SHA.  
Preuves : [PR #2](https://github.com/takatakca/OOEUF.CA/pull/2), [comparaison](https://github.com/takatakca/OOEUF.CA/compare/main...clone/pppmtl-structure).

### Cycle 3 — CI liée au SHA exact
Run [49294399267](https://github.com/takatakca/OOEUF.CA/actions/runs/49294399267) correspond exactement au HEAD `5b604a8f0c067e6d25da4526bdd27f9b064b7914`, événement `pull_request`, **COMPLETED / SUCCESS, 2/2 jobs**. Job qualité/build : toutes les étapes réussies (vérification release offline, Nitro, TypeScript, lint, tests sécurité/commande/marque/intégration). Job PostgreSQL : migrations, rôle de test limité, isolation tenant, paiements atomiques, leases et commandes durables réussis. Inventaire d'artefacts : **aucun artefact**. CI verte = preuve CI seulement, pas déploiement, image ou digest de production.  
Preuves : [run exact](https://github.com/takatakca/OOEUF.CA/actions/runs/49294399267).

### Cycle 4 — PRs et issues ouvertes
Recherche ciblée dans le dépôt et lecture de l'API GitHub : seule PR ouverte trouvée = **#2**. La liste des issues ouvertes contient un seul élément, qui est la PR #2 représentée aussi comme issue; **aucune issue ouverte distincte** n'a été trouvée. La référence « PR #43 » n'est pas corroborée dans `takatakca/OOEUF.CA`. Ne pas la rattacher à ce dépôt sans URL/repo probant.  
Preuves : [PR #2](https://github.com/takatakca/OOEUF.CA/pull/2), [issues](https://github.com/takatakca/OOEUF.CA/issues).

### Cycle 5 — notes de continuité, file d'attente et cohérence documentaire
Lecture de `AGENTS.md`, du début de `WORKLOG.md`, `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, `docs/PHASE-5-OOEUF-2026-12-14.md` et des audits Clover/routes. Le `TASK_QUEUE.md` candidat est présent sur la branche PR mais renvoie 404 sur `main`; les notes de l'application doivent donc être consultées sur la branche PR sans les présenter comme l'état de `main`. `PROJECT_STATUS.md` et les premières sections du handoff ont des checkpoints antérieurs (HEAD c726d8c, CI 49252098119) que les notes successeur plus récentes dépassent. `DECISIONS.md` conserve la décision historique d'un rail de 12 plats, en tension avec le catalogue public actuel 196 produits et les manifestes 198/195/196. Cette contradiction nécessite une décision propriétaire, pas une modification automatique.

### Cycle 6 — vitrine d'accueil et identité NDG
Lecture fraîche de [ooeuf.ca](https://ooeuf.ca/). Le titre public indique désormais « OOEUF : fast food à NDG, ouvert jusqu'à 23 h ». La page présente NDG **6280 av. Somerled, Montréal QC H3X 2B6**, téléphone **(450) 999-4999**, et deux lieux ouverts (NDG et Saint-Léonard); les blocs du pied de page affichent 11 h–23 h tous les jours pour les deux. Le compteur de l'accueil annonce **193 articles**, alors que la page Menu annonce 196 produits. Les récompenses sont « en préparation », l'achat de cartes-cadeaux en ligne n'est pas disponible et l'aperçu application est étiqueté démo. Le CTA support dit toujours **« Appeler BMBD »**.  
Preuve : [accueil public](https://ooeuf.ca/).

### Cycle 7 — menu public et commande (sans interaction)
Ouverture par le lien public vers [`/menu`](https://ooeuf.ca/menu) : **17 catégories / 196 produits**. Les catégories visibles sont largement casse-croûte (poulet, ailes, trios, combos, pizza, poutines, pita, salades, mexicain, pâtes, desserts, boissons, extras); aucune catégorie déjeuners de premier niveau ne ressort dans cette navigation. La page inclut le produit « service traiteur NOEL » à 434,88 $ avec un contrôle « Ajouter ». La page affiche aussi « Appelez BMBD NDG pour commander et confirmer le lieu de ramassage ». Rien n'a été ajouté au panier ou soumis; présence d'un bouton n'est pas preuve d'un checkout réel ou d'une disponibilité Clover.

### Cycle 8 — plateformes de livraison externes
Les deux liens externes restent visibles sur l'accueil. [Uber Eats — O'OEUFS EXPRESS (NDG)](https://www.ubereats.com/ca-fr/store/ooeufs-express-ndg/bLs3TMOiWVG4jBEUK9USGg) affiche l'adresse 6280 Avenue Somerled mais le code postal **H4B 2V5** (différent du master H3X 2B6), heures **16 h 30–03 h 15**, et « Livraison non disponible » à l'instant de lecture. Sa FAQ dit de saisir l'adresse pour vérifier l'éligibilité : ne pas conclure à une indisponibilité générale. [DoorDash store 34525477](https://www.doordash.com/fr-CA/store/34525477/) affiche exactement « **OOeuf n'est pas actif** » / « n'est pas offert sur DoorDash pour le moment ». Le code candidat `src/config/brands.ts` marque DoorDash 34525477 `live: false`, mais le site public continue d'afficher ce lien. Aucune plateforme marchand n'a été modifiée.  
Preuves : [Uber Eats](https://www.ubereats.com/ca-fr/store/ooeufs-express-ndg/bLs3TMOiWVG4jBEUK9USGg), [DoorDash](https://www.doordash.com/fr-CA/store/34525477/), [accueil](https://ooeuf.ca/).

### Cycle 9 — pages de lieux, carte et suivi
Le lien carte NDG de l'accueil ouvre Google Maps avec le libellé **« Bin Molle & Bin Dure, 6280 Av. Somerled »**. La page publique `/locations` a le titre **« Bin Molle & Bin Dure Locations | Montréal & Area »**; `/track` a le titre **« Track your order | Bin Molle & Bin Dure »** et affiche le bouton **« BMBD Direct »**. Ces surfaces ne sont pas cohérentes avec la marque OOEUF malgré le contenu principal OOEUF.  
Preuves : [carte NDG](https://www.google.com/maps?output=embed&q=Bin+Molle+%26+Bin+Dure%2C+6280+Av.+Somerled%2C+Montr%C3%A9al%2C+QC+H3X+2B6), [emplacements](https://ooeuf.ca/locations), [suivi](https://ooeuf.ca/track).

### Cycle 10 — routes techniques / Clover / pages légales
La route source `src/routes/api/public/clover-menu.ts` répond **HTTP 503** si l'inventaire complet ne peut pas être obtenu; le corps exact enregistré dans le dernier GET du 14-12 à 09:13 UTC est **`Live Clover menu unavailable`**. Le lecteur web ne peut pas ouvrir de nouveau `/api/public/clover-menu` ou `/healthz` dans cette passe : le message exact actuel du lecteur est **`URL https://ooeuf.ca/api/public/clover-menu is not accessible via this tool.`** Cela ne confirme ni un 503 actuel, ni une panne Coolify. La vérification antérieure distingue le service partagé BMBD (health `service=bmbd`, architecture ON2GO attendue) de la preuve que le candidat OOEUF est en production. Les notes route du dernier contrôle ont aussi relevé `/terms` et `/privacy` en 404, tandis que `/privacy.html`, `/data-deletion.html` et `/app-return.html` étaient des pages MontrealHub/BMBD; ce statut antérieur n'a pas pu être confirmé par l'inspecteur lors de cette passe. Le candidat OOEUF conserve privacy/deletion en brouillon/noindex; le brouillon de retour mobile redirige vers `montrealhub://order/<id>`, alors que la dernière observation live documentée utilisait `montrealhub://orders`.  
Preuves : [route Clover candidate](https://github.com/takatakca/OOEUF.CA/blob/clone/pppmtl-structure/src/routes/api/public/clover-menu.ts), [audit public](https://github.com/takatakca/OOEUF.CA/blob/clone/pppmtl-structure/docs/OOEUF-PUBLIC-LIVE-ROUTE-AUDIT-2026-12-14.md), [brouillon privacy](https://github.com/takatakca/OOEUF.CA/blob/clone/pppmtl-structure/public/privacy.html), [brouillon suppression](https://github.com/takatakca/OOEUF.CA/blob/clone/pppmtl-structure/public/data-deletion.html), [retour app](https://github.com/takatakca/OOEUF.CA/blob/clone/pppmtl-structure/public/app-return.html).

### Cycle 11 — SEO et architecture candidate
Sur le code candidat : `__root.tsx` génère title/description/OG par marque et ajoute `noindex,nofollow` en preview; les routes `robots.txt` et `sitemap.xml` existent; les pages de lieux ajoutent des balises canonical et des données structurées Schema.org de type restaurant. Mais les lectures LIVE de `/robots.txt` et `/sitemap.xml` sont inaccessibles via l'inspecteur, et les pages de lieux/suivi visibles restent BMBD-branded. Canonical public actuellement observé sur l'accueil : `ooeuf.ca`; la note route antérieure a également observé un canonical sur l'alias ON2GO, tandis que le code candidat choisit l'origine par domaine. La décision du propriétaire/SEO sur l'hôte canonique et les redirections reste ouverte.

### Cycle 12 — sécurité, accessibilité et performance
Lecture source seulement (non LIVE) : l'aide de réponse candidate applique `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, une directive CSP `frame-ancestors 'self'`, et `no-store`/`X-Robots-Tag` sur des chemins privés. Cette CSP ajoutée par ce helper ne prouve pas une politique CSP complète; aucun en-tête live n'a été lu. Le CSS contient `:focus-visible` et plusieurs règles `prefers-reduced-motion`; header et cartes contiennent des attributs ARIA/alt. Cela constitue des points de contrôle source, pas une certification d'accessibilité. Aucun test clavier complet, lecteur d'écran, contraste, axe/WAVE, appareil réel, Lighthouse/PageSpeed ou mesure LCP/INP/CLS n'a été obtenu. Aucune mesure de performance ne doit être inventée.

### Cycle 13 — configuration candidat versus vitrine
Sur le candidat, le bloc NDG configure Uber Eats `live: true`, DoorDash 34525477 `live: false`; l'agrégateur `external-presence.ts` est conçu pour n'exposer que les canaux marqués actifs. Sur LIVE, les deux liens restent visibles. Le candidat ne doit pas être présenté comme le build servi. L'emplacement Clover/merchant IDs restent non certifiés dans les notes de crosswalk; les 11 lignes sans ID autonome, les écarts tarifaires historiques (Poutine Steak +1,44 $; cheesecake entier +6,58 $ selon le relevé) et la classification 196/198/195 restent soumis à arbitrage/confirmation.

## File d'attente successor — à traiter dans cet ordre

1. **Matt / propriétaire :** trancher la proposition commerciale et le menu de référence (rail historique 12 articles vs vitrine publique 196 produits; manifestes maître 198/195/196), lignes non résolues, promos téléphone, bols exclus, prix et modificateurs. Ne masquer, recréer ou repricer aucun article par inférence.
2. **Matt / propriétaire :** confirmer le périmètre des succursales (NDG, Saint-Léonard; statut Hochelaga), téléphone, heures, adresses publiques, identité du lieu sur Maps et l'hôte canonique `ooeuf.ca` / alias ON2GO.
3. **Opérateur marchand autorisé :** lecture seule de la présence du token et du merchant ID (booléens seulement, jamais les valeurs) et diagnostic des trois collections Clover `items`, `modifier_groups`, `categories`; fournir un export frais avec merchant/location IDs et disponibilité. La réponse publique enregistrée est **503 / `Live Clover menu unavailable`**; stationner si l'opérateur ne peut pas fournir ces preuves.
4. **Opérateur/Coolify et admin autorisés :** identifier cible/app/environnement et topologie, puis fournir la preuve non-secrète de SHA + digest, base PostgreSQL, backup, restauration isolée, rollback et staging isolé. Préparation staging ≠ exécution. Ne pas déployer sans autorisation séparée.
5. **Matt / propriétaire / commerçant :** confirmer les fiches Uber Eats (H4B 2V5 / 16:30–03:15 / disponibilité par adresse) et DoorDash (34525477 inactif) avant correction de données ou retrait/réactivation des liens.
6. **Matt / propriétaire + réviseur juridique/confidentialité :** fournir textes clients Conditions/Privacy, contact responsable, mécanisme suppression/SLA et validation du schéma d'app; ne pas publier les brouillons actuels.
7. **Matt / SEO :** corriger les titres/contenus BMBD visibles sur `/locations`, `/track`, carte NDG et appels support seulement après validation de la marque/succursale, puis valider canonical, robots, sitemap, schema et NAP sur le site servi.
8. **Équipe contenu/owner :** logo officiel, vraies photos approuvées; vérifier les réseaux/rating/Skip/Birdeye avant affichage.
9. **Successeur technique :** après décision propriétaire, effectuer tests d'accessibilité clavier/lecteur d'écran/contraste et performance réelle LCP/INP/CLS sur appareils et réseaux représentatifs. Les observations CSS seules ne remplacent pas ces tests.

## Synchronisation et actions de sécurité

- Notes GitHub mises à jour uniquement sur la branche de PR `clone/pppmtl-structure`, pas sur `main`.
- Aucun connecteur Google Drive n'est disponible dans cette session; la recherche de Library n'a pas trouvé les notes Drive. **Aucune synchronisation Drive n'est revendiquée.**
- Aucun secret lu/copier/collé; aucune écriture Coolify, déploiement, redémarrage, suppression, modification DNS/production, écriture Clover/merchant/catalogue/prix, commande, panier, paiement, achat, fusion, rebase, reset, déconnexion ou courriel.
- Aucune action sur `inntime.ca` ou une autre marque.
- Aucun 503 Coolify n'a été établi dans cette passe. Le 503 documenté est celui de la route publique de menu Clover; les limites d'accès du lecteur web ne doivent pas être présentées comme une panne d'origine.

**Conclusion : NON FINALISÉ.** PR #2 reste un candidat brouillon non fusionné; CI exacte verte sans artefact; l'application candidate n'est pas prouvée déployée; les routes live, données commerçant, légal et preuve de release restent incomplètes. Ne pas déclarer 100% LIVE.
