# OOEUF.CA — audit public live

**Date:** 2026-12-11 (America/Toronto)  
**Status:** AUDIT DOCUMENTÉ — NON VALIDÉ / NON TERMINÉ  
**Repository:** takatakca/OOEUF.CA  
**Live site:** https://ooeuf.ca/

## Scope and safety
Read-only public review of the live website, public order destinations, discoverability and competitor context. No order was placed, no cart was submitted, no payment or purchase was attempted, and no production code or business-account setting was changed. This file records findings; it is not a deployment or an approval to change commercial details.

## Executive summary
The homepage is publicly accessible and crawlable. However, branch identity and order-channel routing are not consistent across the first-party homepage, the PPP brand page, ordering platforms and the repository's existing company notes. These are release-blocking business-data issues. Performance metrics and the complete mobile checkout experience have not been validated.

## Findings verified on 2026-12-11

### P0 — branch identity is inconsistent
- The homepage at https://ooeuf.ca/ presents two locations: Montréal-Nord (6241 boul. Léger, H1G 6K8) and Saint-Léonard (5839 rue Jean-Talon E, H1S 1M4).
- The PPP group brand page at https://www.pppmtl.com/marques/ooeuf publishes NDG (6280 av. Somerled), Saint-Léonard (5839 rue Jean-Talon E) and Hochelaga (3583 rue Sainte-Catherine E).
- The repository README also lists NDG, Saint-Léonard and Hochelaga, while the current OOEUF homepage lists Montréal-Nord and Saint-Léonard.
- Public third-party listings describe the NDG kitchen as a late-night operation. Do not assume it is the same storefront, store ID or service-hours profile as the breakfast proposition without operator confirmation.

**Required decision:** the business owner must confirm the canonical active OOEUF locations, public-facing names, full addresses, hours, telephone numbers and which brand/store ID applies to each one. Do not silently choose one source over another.

### P0 — pickup routing is not branch-specific
- Both pickup links rendered on the homepage resolve to the same Clover destination: https://www.clover.com/online-ordering/6280
- Clover returned “You need to enable JavaScript to run this app” to the read-only page inspector. The actual selected store and its menu therefore remain unverified.
- A customer choosing either Montréal-Nord or Saint-Léonard must not be sent to an unconfirmed shared store.

**Required fix after branch confirmation:** assign the correct Clover URL to each location and verify the displayed restaurant name/address before any order can be submitted.

### P0 — delivery destinations do not consistently match the homepage
- The homepage primary Uber Eats link opens O'OEUFS EXPRESS (NDG), shown by Uber Eats at 6280 Avenue Somerled. Uber Eats shows “Delivery unavailable” while its FAQ says the store offers delivery; that is internally inconsistent and may be address-/time-dependent.
- The separate Saint-Léonard Uber Eats link exists, but its destination could not be inspected in this pass.
- The homepage primary DoorDash link opens https://www.doordash.com/en-CA/store/34525477/, where DoorDash explicitly displays “OOeuf is not active”.
- The separate DoorDash link in the Saint-Léonard section opens https://www.doordash.com/en-CA/store/33597929/, which identifies the offer as a “Virtual Brand” associated with On2Go. Its mapping to the intended OOEUF branch is not proven.

**Required fix after branch confirmation:** use unique, verified merchant links per location; remove inactive links; do not present an On2Go virtual-brand destination as OOEUF's branch until ownership and branch mapping are confirmed.

### P0 — contact details conflict
- The homepage displays telephone +1 514-458-4587 and a WhatsApp link to +1 450-999-4999.
- The repository README and PPP brand page use +1 450-999-4999 for OOEUF.
- This mismatch can cause lost calls or customer confusion.

**Required decision:** confirm the official phone and WhatsApp contact, then align the website, repository notes, merchant listings and ordering platforms.

### P1 — positioning and menu architecture
- Homepage title/hero position OOEUF as “Déjeuners copieux” in Montréal-Nord and Saint-Léonard, with eggs, bagels, English muffins, croissants, oatmeal and waffles.
- The same homepage menu exposes a much broader catalogue: wings/nuggets, fried chicken, trios, family combos, pizza, submarines, fries/poutines, snack-bar items, pitas/wraps/plates, salads, Mexican dishes, pasta, desserts and drinks.
- There is no clearly named breakfast category in the visible top-level menu list. Breakfast products are highlighted in the hero copy/images but are not as easy to identify in the category navigation.

**Recommended fix:** either make breakfast a first-class menu category and clearly separate the wider all-day/late-night offer, or revise the positioning/title and local copy so customers understand the actual menu and hours. Do not remove or reprice menu items without merchant approval.

### P1 — SEO and local search
- Homepage title is descriptive and includes Montréal-Nord and Saint-Léonard.
- Homepage H1 is only “OOEUF”; use a more descriptive H1 and local branch content if this matches the confirmed business model.
- The homepage publishes two branch address blocks and a large menu on one page. Create distinct location landing pages only after the canonical location list is approved.
- Validate unique title/description/canonical, Restaurant/LocalBusiness structured data, NAP consistency, sitemap and robots directives.
- /robots.txt and /sitemap.xml could not be inspected through the read-only web inspector on this run. This is unverified, not proof that either file is missing.

### P2 — performance, accessibility and mobile
- No Lighthouse/PageSpeed or field Core Web Vitals report was obtained. Do not publish invented performance scores.
- Complete a real mobile-device pass for navigation, sticky order CTA, branch choice, menu readability, image loading, contrast, focus states and tap targets.
- Measure LCP, INP and CLS on mobile and desktop; optimize large images and third-party scripts based on measured results.
- Verify the menu and ordering handoff at the last pre-submit stage only; do not place an order or payment.

## Competitor context
Relevant breakfast/brunch positioning in Saint-Léonard includes Petinos and L'Œufrier. OOEUF's distinction should be explicit: classic breakfast, broader snack-bar selection, late-night operation, or a branch-specific mix. Competitor examples are context, not proof of OOEUF's own positioning or operating hours.

## Prioritized acceptance checklist
- [ ] Owner confirms the exact active OOEUF locations and their public identities.
- [ ] One canonical phone and WhatsApp contact are confirmed.
- [ ] Each location has a unique correct Clover pickup destination; branch name/address verified.
- [ ] Uber Eats destination for each advertised location is correct and available under the intended merchant listing.
- [ ] DoorDash links are active, branch-correct and not mistakenly routed to an unrelated virtual brand.
- [ ] Public hours and delivery/pickup availability agree across the site and merchant listings.
- [ ] Breakfast vs. wider menu positioning and category navigation are clarified.
- [ ] Location-specific SEO, schema, canonical tags, sitemap and robots rules are inspected and verified.
- [ ] Mobile usability and real performance metrics are recorded.
- [ ] Final non-transactional order-handoff test reaches the correct store and stops before submit/payment.

## Technical status
- No source-code changes made.
- No production deployment performed.
- No account access, login, purchase, order, payment, external permission request or email sent.
- GitHub note only: LIVE-AUDIT-2026-12-11.md.

## Remaining blockers to 100%
The public and repository sources disagree on canonical branches, order-platform store IDs and contact details. Those operational facts require confirmation from the authorized business owner/merchant account. Clover's live store selection requires JavaScript and cannot be conclusively checked in this read-only pass. Google Drive note synchronization is blocked in this ChatGPT workspace because the Google Drive connector is disabled by the administrator and marked unavailable. Real-device mobile/performance testing also remains outstanding.
