# Decisions (signed Taktak)

1. The site is a copy of the takatakca/pppmtl codebase; only logo, name, brand texts, menu and data change.
2. The internal id of the hub brand stays "ppp" (visible brand = O’oeuf déjeuner) so the code stays mergeable with pppmtl. Env names PPP_* and component names (usePPP, PPPLogo…) are kept for the same reason.
3. Menu = the 12 master-menu v3 items mapped in src/config/clover-item-map.ts and listed in the hub brand rails; the menu repository filters to them.
4. Site ids of five trio items keep the old "boisson" spelling so links stay stable; their visible names say « breuvage ».
5. Unconfirmed data (socials, Google rating, Skip, Birdeye) is null and hidden, never replaced with another brand’s.
6. Excluded on purpose: QUADRO-HOLDINGS invoices, mobile/, PPP brand assets.
