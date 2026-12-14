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
