# Project status

Verified locally (2026-12-06): `tsc --noEmit` 0 errors · `eslint .` 0 errors (21 pre-existing style warnings) · `vitest run` 288 passed, 14 skipped · `vite build` OK.

NOT verified: no deployment, no live server-side check, no Clover write, no real order. Nothing here proves the site is live.

Exists in code: home, menu, /offers, /rewards, order, contact (copied from pppmtl). Data: O’oeuf only.


## 2026-12-10 — Current finalization audit

- Exact repository: `takatakca/OOEUF.CA`; active application branch `clone/pppmtl-structure`; PR #2 remains draft/open and unmerged against `main`.
- Code/test change on the branch: NDG DoorDash store `34525477` is now `live: false` because the official public DoorDash page states that OOeuf is not active. Added a regression test. This is a source-branch correction only; the production website has not been changed by this PR.
- CI: run `48658604038` for source/test commit `a8a7648` failed at ESLint/Prettier only on the changed one-line DoorDash object. Nitro build, TypeScript and the PostgreSQL job passed; the application test step was skipped after lint failed. This commit reformats the object; the full CI must pass on the updated branch head before release.
- Public site audit: the live page still presents a breakfast proposition but exposes a broad mixed catalogue (including pizza, wings/chicken, pitas, tacos, pasta and desserts). Its location block lists `6241 boul. Léger, Montréal, QC H1G 6K8`, while the company master and application record list NDG at `6280 av. Somerled, Montréal, QC H3X 2B6`; the company master identifies 6241 boul. Léger as the tax-file address, not the NDG restaurant address. Do not infer or publish a correction without Matt's confirmation.
- Public contact audit: the live page labels `+1 514-458-4587` as telephone and `+1 450-999-4999` as WhatsApp, while the current canonical brand master says `+1 450-999-4999` is the restaurant phone. Exact direct voice line requires Matt's confirmation.
- Public NDG Uber Eats listing is visible but currently says delivery unavailable; it displays `6280 Avenue Somerled`, postal code `H4B 2V5`, and hours `16:30–03:15`, conflicting with the canonical postal code `H3X 2B6` and 11:00–23:00 schedule. Do not overwrite either source until the owner reconciles it.
- Direct competitor benchmark refreshed from official sites: Allô mon Coco promotes location search, kids' menu, nutrition/allergen information, online takeout/delivery, social channels and gift cards; L'Oeufrier distinguishes breakfast/lunch/kids/beverage menus and promotes location search, online ordering, gift cards and loyalty. See competitor addendum below.
- Not certified: current production commit/deployment, Coolify/PostgreSQL production configuration, server-side health/order path, branch-specific Clover/provider mapping, a working delivery checkout, approved v3 item/price data, original photo/logo approvals, socials/ratings/Skip/Birdeye, and Hochelaga scope/postal address.
- Disposition: NON FINALISÉ — do not merge or deploy. No payment, purchase, Clover write, customer order, external message, secret handling or production configuration change was performed.
