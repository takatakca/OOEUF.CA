# Competitor: Notre-Boeuf-de-Grâce (NDG, 5732 rue Sherbrooke O.)

Updated 2026-12-10 (first version 2026-12-06 was search-only). Sources actually consulted on 2026-12-10:
- Official site https://notreboeufdegrace.ca/ (fetched; the fetch returned a summary, so menu items and prices were not visible to me).
- restomontreal.ca listing https://www.restomontreal.ca/resto/notre-boeuf-de-grace-montreal/9101/fr/ (fetched).
- Uber Eats and DoorDash store pages (search results only, not opened in full).

## Verified facts
- NDG: 5732 rue Sherbrooke O., H4A 1W8, tel. (514) 369-9090, daily 11:00–midnight (restomontreal). Brunch, wheelchair-accessible entrance, terrace; pays by Mastercard, Visa, Interac.
- Google rating 4.2 (2000+ ratings, as of 2026-12-01, per restomontreal); restomontreal rating 4.1 from 354 reviews.
- Site pages: Accueil, Menu (FR and EN), Contact, Réservations, Commande en ligne, Cartes-cadeaux, panier, recherche; bilingual FR/EN; Instagram and Facebook links; 15 addresses listed (NDG, Centre-ville, Laval, Verdun, Longueuil, Saint-Sauveur…).
- Ordering: direct "Commander en ligne" page and the order.online platform; DoorDash and Uber Eats storefronts exist (Uber Eats NDG 4.4 with 5,000+ ratings per search result); table reservations via OpenTable.
- Gift cards: purchase plus balance check (external link).
- Not found on the site (not necessarily absent): loyalty program, dietary/allergen info, kids menu, opening hours, phone, jobs/franchise page.
- Positioning (restomontreal): burgers, comfort food, poutine, brunch; fresh beef ground daily on site.

## Where O’oeuf is behind (verified comparison)
- No public rating shown (Google rating still unknown/null in our config) versus 4.2 on 2000+ Google ratings.
- No Instagram/Facebook links yet (accounts not confirmed).
- Two locations versus 15; menu limited to 12 v3 items.
- No marketplace listings recorded for Saint-Léonard; Skip/Birdeye unknown.

## Where O’oeuf already matches or leads (in this repo, verified in code/pages locally)
- Direct online ordering, gift cards block, O’oeuf Rewards (/rewards) and /offers; site in FR, EN and ES; opening hours and phone shown on the site; 11 h–23 h daily.

## Useful additions (all wait on Matt or on verified data — nothing invented)
1. Show the Google rating and link to reviews once the real O’oeuf listing numbers are confirmed.
2. Add Instagram/Facebook links once Matt confirms the accounts.
3. Allergen/dietary labels and a kids menu only if the master menu v3 contains them.
4. Keep the loyalty program (/rewards) front and centre: no loyalty program was found on the competitor’s site.
5. Claim/complete the restomontreal.ca and Google listings (restomontreal offers "claim this listing").

No code change was made because of this analysis.


---

## Direct breakfast-segment benchmark addendum — 2026-12-10

The following comparison was checked against official competitor websites on 2026-12-10, in addition to the existing Notre-Boeuf-de-Grâce comfort-food benchmark.

### Allô mon Coco
Official FAQ: https://allomoncoco.com/en/frequently-asked-questions/
- Its site describes a breakfast/brunch proposition, restaurant locator with 49+ locations, and per-location opening-hour pages.
- It explicitly surfaces a kids' menu (10 and under), nutrition/allergen information, healthy menu choices, online ordering for takeout/delivery (own site and marketplace options), social channels/newsletter, and physical/electronic gift cards.
- Competitive lesson: make verified store details easy to locate, keep breakfast/menu content coherent, and surface only confirmed family, nutrition, ordering and gift-card features.

### L'Oeufrier
Official site: https://www.loeufrier.ca/
- Its navigation clearly separates regular breakfast, lunch, kids' menu, beverages and an early-bird menu.
- It surfaces a store locator, online ordering, gift cards and a loyalty-points programme.
- Competitive lesson: clear menu architecture and visible location/loyalty/order journeys help customers understand the offer quickly.

### O'oeuf disposition
The current live O'oeuf home page advertises breakfast, while the public catalogue includes many unrelated/legacy categories; the PR branch currently models a 12-item burger/hot-dog/poutine assortment. This is a material positioning/menu conflict, not a safe copy-edit. Matt must decide which approved menu and brand proposition is authoritative before publication. Do not invent kids' dishes, allergen claims, dietary labels, hours, locations, promotions or loyalty benefits. The code already contains a rewards area; verify it against the actual approved programme before promoting it.


## Direct breakfast-segment refresh — 2026-12-13

### OOEuf public storefront snapshot
The public home page was readable in the web index today: it presents 193 menu items across 17 categories, including fried chicken, wings, combos, pizza, subs, poutines, pita/wraps, Mexican, pasta, desserts and beverages. It offers pickup and delivery subject to availability, says OOEUF Rewards is still in preparation with no points currently accruing, and says online gift-card purchase is not yet available. Its app preview is explicitly marked demo content. The help section renders “Appeler BMBD”; the exact label was not found in the OOEUF repository search, so its owning source is unresolved. This public snapshot does not identify the deployed commit.

Source: [OOEUF public home page](https://ooeuf.ca/).

### Allô mon Coco — direct breakfast/brunch competitor
Its current official [FAQ](https://allomoncoco.com/foire-aux-questions/) and [menu](https://allomoncoco.com/menu/) expose a structured breakfast/brunch offer, kids' menu, nutrition and allergen information, online takeout/delivery, physical and electronic gift cards, location pages and 49+ locations announced by the brand. Its menu architecture includes signature brunches, eggs Benedict, casseroles, waffles, crêpes/pancakes, grilled cheese/wraps, wellness choices, eggs, omelettes, lunch and beverages.

### L'Oeufrier — Quebec breakfast competitor
The current official [home page](https://www.loeufrier.ca/) separates regular breakfast, lunch, kids' menu and beverages, and surfaces location search, online ordering, gift cards and a loyalty-points programme.

### What OOEUF can use — only after owner/data approval
1. Resolve the contradiction between the public 193-item/17-category catalogue and the candidate's 12-item mapping, then publish one accurate menu per approved brand/location.
2. Keep pickup/delivery availability and location details explicit and independently verified.
3. Add kids' menu or nutrition/allergen information only if supported by approved recipes, ingredient/allergen matrix and owner sign-off.
4. Do not market rewards or online gift-card purchasing while the public site says they are not active.
5. Treat the mislabelled “Appeler BMBD” control as an ownership/routing issue; do not patch a shared application or another brand from this OOEUF PR without identifying the owning target.

No competitor text, photos, menu descriptions or promotional claims were copied. No application change was made in this refresh because the menu, data and ownership prerequisites remain unapproved.
