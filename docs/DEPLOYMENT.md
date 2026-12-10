# Deployment

Target: Coolify, PostgreSQL only (no MongoDB, no WordPress). LIVE keys only, never test mode. Secret names are in .env.example (names only, never values). Before saying "deployed": check /healthz returns the expected commit and exercise a server-side path. Not done yet.


## 2026-12-10 — Release gate

No deployment was performed. The current repository notes do not provide a verified Coolify project/target, production PostgreSQL configuration, authorized deployment context, or an explicit reversible rollback procedure. The existing requirement to check `/healthz` and exercise a server-side order path is necessary but is not, by itself, a complete safe deployment/rollback runbook.

Do not merge or deploy on the strength of CI alone. Before release, Matt must provide/confirm the production target and approved environment setup through the authorized secret-management path, an explicit backup/rollback procedure, correct merchant/location mappings and approved business data. Then run staging checks, verify `/healthz` reports the exact candidate commit, exercise a controlled non-customer server-side order path without charging or placing a real order, deploy using the documented reversible procedure, and recheck the live commit and server-side path. No secret values belong in GitHub.
