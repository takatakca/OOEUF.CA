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
