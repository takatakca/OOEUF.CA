# OOEuf product photos in the repository

**10 December 2026 · ChatGPT · source [816db77](https://github.com/takatakca/OOEUF.CA/tree/816db77c56fed03a2b037827a58c09150e7069a1/public/menu/clover)**

I viewed each of the 12 repository thumbnails and checked the two poutines and onion rings at full resolution for packaging details. I compared the subjects with the [historical Clover snapshot](../src/data/clover/inventory.snapshot.json) dated 29 October and the [OOEuf menu](../src/config/brands.ts). Every pair decoded at 400 × 300 and 1200 × 900 pixels. All 24 file hashes differ. The table gives the first 12 hexadecimal digits of the large file’s SHA-256.

No legible old address, promotional price or clearly identifiable third-party brand appeared in the thumbnails. These observations cannot establish the kitchen of origin, rights, serving specifications or identity with a Canva creation. No Canva box has been changed. All 12 owner approvals remain open.

| Stored preview | Product and Clover ID | Large file and SHA-256 prefix | Visual evidence and review points |
| --- | --- | --- | --- |
| ![Big Matt](../public/menu/clover/GEXZQ53GK93C0-400.webp) | Big Matt · `GEXZQ53GK93C0` | [`bdb04bfc952d`](../public/menu/clover/GEXZQ53GK93C0-1200.webp) | Two patties and cheese. The Big Matt option specifies two patties. Confirm the default cheese and toppings. |
| ![Cheeseburger](../public/menu/clover/HM49MB9XYVMWT-400.webp) | Cheeseburger · `HM49MB9XYVMWT` | [`df1f2a46e575`](../public/menu/clover/HM49MB9XYVMWT-1200.webp) | Single patty with yellow cheese, salad and sliced vegetables. Burger reaches both sides of the frame. |
| ![Hamburger](../public/menu/clover/TNHW4S2PJPDET-400.webp) | Hamburger · `TNHW4S2PJPDET` | [`4111df801500`](../public/menu/clover/TNHW4S2PJPDET-1200.webp) | Single patty with vegetables and pickles. No obvious cheese slice. Distinct from the cheeseburger. |
| ![Philly Burger](../public/menu/clover/8RRW243269DSP-400.webp) | Philly Burger · `8RRW243269DSP` | [`73e1da9a5f9b`](../public/menu/clover/8RRW243269DSP-1200.webp) | Sliced meat above a patty with melted cheese. Both edges are tightly cropped. Confirm the patty plus sliced meat presentation. |
| ![Sloppy Joe](../public/menu/clover/DRWRTRPHWEBSG-400.webp) | Sloppy Joe · `DRWRTRPHWEBSG` | [`c9cf67b3d5dd`](../public/menu/clover/DRWRTRPHWEBSG-1200.webp) | Sauced crumbled filling. A pickle sits separately on the plate. Confirm whether it comes with the sandwich. |
| ![Burger poisson](../public/menu/clover/QXSABG94QS1F0-400.webp) | Burger poisson · `QXSABG94QS1F0` | [`b978ff8f28cc`](../public/menu/clover/QXSABG94QS1F0-1200.webp) | Breaded fillet with lettuce, tomato and a yellow slice. Confirm cheese inclusion. The protein cannot be identified from appearance alone. |
| ![Hot-dog Michigan](../public/menu/clover/BCFQM8RZZ9GMP-400.webp) | Hot-dog Michigan · `BCFQM8RZZ9GMP` | [`bbf5f7fed60c`](../public/menu/clover/BCFQM8RZZ9GMP-1200.webp) | Toasted bun with a brown meat-style topping. The hot dog is small in the frame. Confirm the sauce and serving. |
| ![Hot-dog suprême](../public/menu/clover/43472J9YW6ZA0-400.webp) | Hot-dog suprême · `43472J9YW6ZA0` | [`500c60869767`](../public/menu/clover/43472J9YW6ZA0-1200.webp) | Bacon strips and sliced cheese on a toasted hot dog, consistent with the listed variant. |
| ![Hot-dog toasté](../public/menu/clover/H22MA0YY0R4TW-400.webp) | Hot-dog toasté · `H22MA0YY0R4TW` | [`619c8ff40ee0`](../public/menu/clover/H22MA0YY0R4TW-1200.webp) | Toasted bun, sausage and visible condiments. Check that the toppings match the standard selection. |
| ![Poutine classique](../public/menu/clover/7BF0CQ2WDEY2R-400.webp) | Poutine classique · `7BF0CQ2WDEY2R` | [`11fafadad72e`](../public/menu/clover/7BF0CQ2WDEY2R-1200.webp) | Fries, curds and sauce. Soft detail at full size. Green mark on the bowl is unreadable. Check packaging and use a sharper original. |
| ![Poutine bacon](../public/menu/clover/0JWAY1VMJ2M2J-400.webp) | Poutine bacon · `0JWAY1VMJ2M2J` | [`ef9164fbb731`](../public/menu/clover/0JWAY1VMJ2M2J-1200.webp) | Reddish pieces visible above the curds. Soft detail and the same unidentified green bowl mark. Confirm bacon and packaging. |
| ![Rondelles d'oignon](../public/menu/clover/RT6HGTMYT1F6E-400.webp) | Rondelles d'oignon · `RT6HGTMYT1F6E` | [`06b986a3a584`](../public/menu/clover/RT6HGTMYT1F6E-1200.webp) | Breaded rings in a printed bag with an unlabelled oval. Confirm packaging and the illustrated serving size. |

## Catalogue findings

The [storefront tests](../src/lib/hub-menu.test.ts) check the two WebP variants, the exact 12 menu IDs, cart recovery, placement, search and calculation parity against the committed snapshot. The calculation covers 12 baseline carts plus 624 individually selected options across 88 product/group associations, at quantity two. Some selections repeat a default value. This covers individual choices only. Live inventory, service-specific markups, merchant availability, tax, fulfillment and payment require separate verification.

- The onion-ring item includes both TRIO and COMBO in the snapshot. [BRAND.md](../BRAND.md) restricts upgrades to main dishes. Confirm applicability before changing options.
- [COMPANY-INFORMATION.md](../COMPANY-INFORMATION.md) specifies the pickup factor of 1.15 for DoorDash. BRAND.md describes pickup more generally. Confirm the direct-pickup rule and current approved base prices before changing them.
- The poutines have four size choices each and the onion rings have three. One image per product cannot establish the portion for each size. Obtain approval against the actual serving and packaging.

Keep these files unchanged pending verification. Review the original designs in the existing [Canva matrix](AGENT_HANDOFF.md) separately, recording the date, examiner, evidence, differences and owner decision for each item.
