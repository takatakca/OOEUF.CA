## 2026-12-14 ~03:30 EST — contrôle LIVE / Coolify (cycle 3, lecture seule)

- Arbre GitHub courant : seul workflow Actions `.github/workflows/ci.yml`; aucun workflow de déploiement, Dockerfile, Compose ou fichier de cible Coolify n'est visible. Les notes de staging restent une préparation, pas une exécution.
- Tentatives de lecture de `https://ooeuf.ca/healthz` et `https://www.ooeuf.ca/healthz` : lecteur web renvoie **Internal Error / URL not accessible via this tool** pour les deux; aucun statut HTTP, corps, identité de service ou SHA LIVE n'a pu être capturé. La vitrine publique ne montre pas de SHA. Ne pas interpréter l'erreur du lecteur comme une panne serveur ni comme l'absence de l'endpoint.
- `docs/ISOLATED-STAGING-TEST-PREP.md` reste PREPARED, NOT EXECUTED : Coolify cible/hostname et topologie (shared/standalone) non fournis, restauration isolée non exécutée, rollback non répété, digest d'artefact absent. Pas de preuve PostgreSQL de production.
- **Gate operator :** fournir l'application + environnement Coolify exacts, hôtes et architecture, preuve GET directe de `/healthz` avec SHA attendu et digest indépendant; confirmer PostgreSQL, sauvegarde et test de restauration, rollback, et staging séparé. Avant la recette staging : DB jetable, rôle limité, files/queues vides, workers maîtrisés et sortie réseau vers fournisseurs bloquée. Suivre uniquement les probes non transactionnelles du plan; ne jamais invoquer `/place`, checkout, paiement, impression ou dispatch.
- Aucun secret, changement DNS, accès ou écriture base de production, déploiement, merge ou action commerciale n'a été tenté.

# Deployment

Target: Coolify, PostgreSQL only (no MongoDB, no WordPress). LIVE keys only, never test mode. Secret names are in .env.example (names only, never values). Before saying "deployed": check /healthz returns the expected commit and exercise a server-side path. Not done yet.


## 2026-12-10 — Release gate

No deployment was performed. At the time of the audit the Coolify target, production PostgreSQL configuration, deployment authority and recovery procedure were unverified. The proposed checks below still require an operator and a rehearsal on the confirmed environment.

Do not merge or deploy on the strength of CI alone. Before release, Matt must provide/confirm the production target and approved environment setup through the authorized secret-management path, an explicit backup/rollback procedure, correct merchant/location mappings and approved business data. Then run staging checks, verify `/healthz` reports the exact candidate commit, exercise a controlled non-customer server-side order path without charging or placing a real order, deploy using the documented reversible procedure, and recheck the live commit and server-side path. No secret values belong in GitHub.

## Proposed verification and rollback procedure (task 15)

**Staging and production procedure not executed.** The local rehearsal of the health and validation checks is recorded in [the handoff](AGENT_HANDOFF.md). The authorized operator must confirm the target and rehearse recovery before any release. This proposal grants no permission to merge, deploy or modify data.

### Establish a recoverable baseline

1. Record the approved Coolify application, environment, hostname, candidate Git SHA and CI run. Identify the current working artifact by immutable digest, its revision, configuration version and traffic route. Capture its current responses. If the previous site lacks `/healthz`, document an independent way to verify its identity and availability before switching traffic.
2. Confirm the PostgreSQL instance, tenant and restricted application role through the approved management channel. Record a backup reference, recovery time and successful isolated restore. Compare the applied schema with `db/migrations/` and verify that the previous artifact still works with the candidate schema. Stop if compatibility or recovery is uncertain.
3. Rehearse in isolated staging with empty queues and outbound provider traffic blocked. Never point staging at production data. With `DATABASE_URL` set, [server startup](../src/server.ts) invokes Clover fulfillment and BMO polling even without a web request. Verify worker ownership and handling of pending jobs before any traffic change.

### Verify the candidate

Repeat these checks on the approved staging host and, only after a separately authorized release, on each production host. Stop at the first failure.

1. Require a direct HTTPS `GET /healthz`, HTTP 200, JSON and `Cache-Control: no-store`. Save the response body as `health.json`. Set `EXPECTED_SHA` from the approved build record, independently of the response.

   ```sh
   node scripts/check-release-health.mjs "$EXPECTED_SHA" < health.json
   ```

   Require exit 0, `status: "ok"`, `service: "ooeuf"` and the full expected 40-character commit. [Vite](../vite.config.ts) checks `SOURCE_COMMIT` or `GITHUB_SHA`, then Git HEAD. The [route](../src/routes/healthz.ts) falls back to runtime `SOURCE_COMMIT` only when the build revision is absent. Cross-check the artifact digest against the build record. A matching string alone proves neither artifact provenance nor database readiness.
2. Verify the expected menu and location scope with `GET /api/mobile/v1/catalog`, allowing for its 120-second cache. On the verified candidate only, submit the empty JSON object `{}` as `application/json` to [`POST /api/mobile/v1/orders/check`](../src/routes/api/mobile/v1/orders/check.ts). Expect HTTP 200, `valid: false` and `errors[0].code: "menu_changed"`. This exercises [server validation](../src/lib/mobile/mobile-orders.server.ts) without a customer or order. Never call `/place`, checkout, webhook, print or dispatch actions. Keep successful checkout, payment and fulfillment verification open.
3. Separately verify database connectivity, schema and tenant isolation using authorized read-only diagnostics. Record timestamp, operator, host, expected and observed SHA, artifact digest, HTTP results, validation code, database checks and decision. Omit credentials and customer data.

### If verification fails

Hold staging promotion. If traffic has already switched, the authorized operator should isolate the candidate and its workers, preserve evidence and restore the recorded traffic route, compatible artifact and configuration. Verify the baseline again, including its original revision, service responses, database connectivity and pending work. Reconcile uncertain payments, prints and dispatches before resuming workers. Never replay jobs blindly. If data compatibility is uncertain, keep ordering paused and escalate to the database owner. Restoring a backup over production can erase newer orders and requires a separate recovery decision and reconciliation.


## 2026-12-14 ~04:33 EST — fresh successor health / release check

- Fresh GETs to apex `https://ooeuf.ca/healthz` and alias `https://ooeuf.on2go.ca/healthz` returned `status=ok`, `service=bmbd`, commit `2d547be0f50e200a4da926d0d208ee5696ef772a`. This confirms the shared BMBD health endpoint responds; it does not identify the OOEUF PR candidate or prove OOEUF order/database readiness.
- The public `GET /api/public/clover-menu` now independently returns HTTP 503 on both hosts. The body/source route indicates a fail-closed live inventory path; no upstream-specific failure can be diagnosed from the public response. Operator read-only checks of items, modifier_groups and categories are required.
- PR #2 candidate HEAD `c726d8ca73fd97d66fc00a3f7f9533e79ec2b122` passes exact-head CI run `49252098119` (2/2 jobs), but has no build artifact. The repository tree contains only the CI workflow and no deploy workflow, Dockerfile or Compose file.
- No Coolify target, app-scoped operator credential, isolated staging hostname, production PostgreSQL evidence, restore/rollback rehearsal, immutable digest or approved release authorization is available in this audit. No merge/deployment was attempted.
- The previous 03:30 reader limitation is superseded only for these two current GET checks; it was a tool-access limitation, not proof of server outage. Current verdict remains NO-GO until exact release and server-side behavior are verified.


## 2026-12-14 ~04:38 EST — Clover 503 cause narrowed by source comparison

- At deployed BMBD SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, `fetchLiveInventory()` returns null if `CLOVER_MERCHANT_ID` or `CLOVER_API_TOKEN`/`CLOVER_API_KEY` is missing, or if any REST read of `items`, `modifier_groups` or `categories` fails. `/api/public/clover-menu` maps null to 503. Public 503 does not distinguish these causes.
- BMBD main `240dcb32b4be4fa8e0647c3677d8e38b7ad3116d` is 64 commits ahead / 0 behind and adds non-secret, bounded failure events per resource/reason/status. This diagnostic change is not present in the deployed file; no rollout is assumed.
- `/admin/integrations` is a GET-only, `requireAdmin()`-protected status view. It shows credential-presence booleans, readiness, location mappings and safe event metadata; it never reveals secret values and does not test network availability. Authorized operator only.
- Operator must inspect existing configuration presence and location mapping, then use approved read-only server logs/API checks to test each collection. Do not paste secrets, change credentials, call Clover write APIs or deploy without separate approval and exact-SHA proof.
