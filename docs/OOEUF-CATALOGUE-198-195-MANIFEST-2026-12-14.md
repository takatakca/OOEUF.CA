# OOEUF — manifeste de réconciliation catalogue 198 → 195

**Statut :** preuve documentaire / lecture seule. Aucun article, prix, mapping Clover, fournisseur, base, branche de production ou déploiement n'est modifié par ce manifeste.

**Horodatage :** 2026-12-14 02:46 EST  
**Source primaire catalogue :** Google Drive, `Catalogue produits maître v3.md`, modifié 2026-12-10T07:10:46.117Z.  
**Instruction propriétaire de contrôle :** `takatakca/takatak-v1/docs/INSTRUCTIONS-MATT.md`, directive 2026-12-10 : 198 références maître, 195 visibles en ligne, 3 Bols Choix du Chef exclus du menu en ligne; les 3 promos emporter restent affichées mais téléphone seulement; ne pas recréer les 19 articles Clover sans créneau déjà vérifiés; ramassage +15 %, livraison +20 %.

## 1. Résultat de comptage déterministe

- Fiches produit réelles (`###`) dans la v3 : **198**.
- Catégories comptées : **19**.
- Doublons de titres après normalisation accents/casse/ponctuation : **0**.
- Somme des nombres déclarés dans les en-têtes de catégories : **199**.
- Écart unique en-tête ↔ contenu : **Desserts (17)** contient **16** fiches. Cet en-tête obsolète explique le total 199 obtenu en additionnant les nombres des titres de catégories; les fiches réelles totalisent 198.
- Le bloc final de la v3 dit encore « 199 fiches » et `176 - 7 + 30 = 199`; cette arithmétique historique n'est pas cohérente avec les 198 fiches réellement présentes ni avec l'instruction propriétaire du 10 décembre.

## 2. Classification de travail 198 → 195

Cette classification traduit uniquement la directive propriétaire en manifeste vérifiable. Elle ne prouve pas qu'un item est présent dans Clover ni qu'il peut être commandé aujourd'hui.

| Classe | Nombre | Traitement |
|---|---:|---|
| ONLINE_VISIBLE_ORDERABLE_CANDIDATE | 192 | Visible dans le jeu 195 et candidat à une correspondance Clover après validation ligne par ligne. |
| DISPLAY_ONLY_PHONE | 3 | Visible en ligne, mais téléphone seulement; ne pas créer comme item commandable Clover/web. |
| EXCLUDED_ONLINE_MARKETING | 3 | Les 3 Bols Choix du Chef restent dans le maître 198 mais sont exclus du menu en ligne. |

Contrôle arithmétique : **195 visibles en ligne = 195**, plus **3 exclus marketing = 198 maître**.

## 3. Écarts certains déjà prouvés dans le candidat OOEUF

Le candidat OOEUF documenté à 175 produits / 17 catégories n'est pas encore le manifeste franchise-wide 198/195. Deux lignes sont particulièrement sûres à signaler mais **ne doivent pas être supprimées isolément avant la réconciliation complète**, afin d'éviter de réduire davantage un catalogue déjà incomplet :

- `CLEAN WATER` est encore présent dans `src/data/catalog.generated.ts`, alors que la v3 dit explicitement qu'il est retiré et « ne plus le créer nulle part ».
- `Cheesecake CHOCOLAT CHIPS` est encore présent dans `src/data/catalog.generated.ts`, alors que la v3 le marque discontinué et à retirer de toutes les plateformes.

Ces deux présences sont des écarts source certains, pas une autorisation de mutation. Le candidat reste en même temps en dessous de la cible 195; la correction sûre est donc un remplacement contrôlé par manifeste, pas une suppression ponctuelle.

## 4. Manifeste ligne par ligne

| # | Catégorie maître | Fiche maître | Classe 2026-12-10 |
|---:|---|---|---|
| 1 | Ailes de Poulet ou Croquettes | 6 MCX + Frites + Sauce + Pepsi (CROQ. OU AIL) | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 2 | Ailes de Poulet ou Croquettes | 10 MCX + Frites + Sauce + Pepsi (CROQ. OU AIL) | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 3 | Ailes de Poulet ou Croquettes | 15 MCX + Frites + 2 Sauces + Pepsi (CROQ. OU AIL) | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 4 | Ailes de Poulet ou Croquettes | 25 MCX + Frites + 3 Sauces + 2 Pepsi (CROQ. OU AIL) | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 5 | Poulet frit | 3 MCX + frites + sauce + salade de chou + Pepsi (P. FRITS) | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 6 | Poulet frit | 4 MCX + frites + sauce + salade de chou + Pepsi (P. FRITS) | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 7 | Poulet frit | 9 MCX + frites + 2 sauces + 2 salades de chou + 3 Pepsi (P. FRITS) | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 8 | Poulet frit | 15 MCX + 2 frites + 3 sauces + 2 salades de chou + 4 Pepsi (P. FRITS) | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 9 | Trios #1 à #18 | Trio #1 — 2 hamburgers + frite + breuvage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 10 | Trios #1 à #18 | Trio #2 — Cheeseburger + 6 ailes de poulet + breuvage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 11 | Trios #1 à #18 | Trio #3 — Cheeseburger double + rondelles d'oignon + breuvage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 12 | Trios #1 à #18 | Trio #4 — 2 burgers poulet + frite + breuvage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 13 | Trios #1 à #18 | Trio #5 — Burger poulet + 6 ailes de poulet + breuvage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 14 | Trios #1 à #18 | Trio #6 — Burger double poulet mozza + rondelles d'oignon + breuvage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 15 | Trios #1 à #18 | Trio #7 — 2 hot-dogs Vapeur + frite + breuvage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 16 | Trios #1 à #18 | Trio #8 — 2 hot-dogs Michigan + frites + breuvage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 17 | Trios #1 à #18 | Trio #9 — 2 hot-dogs suprêmes fromage & bacon + frites + breuvage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 18 | Trios #1 à #18 | Trio #10 — 2 pitas Shish Taouk, Shawarma ou Gyros + 2 mini poutines + 2 breuvages | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 19 | Trios #1 à #18 | Trio #11 — 2 assiettes Shish Taouk, Shawarma ou Gyros + 2 breuvages | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 20 | Trios #1 à #18 | Trio #12 — 2 assiettes deux brochettes poulet ou porc + 2 breuvages | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 21 | Trios #1 à #18 | Trio #13 — Pizza-Ghetti | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 22 | Trios #1 à #18 | Trio #14 — Pizza César | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 23 | Trios #1 à #18 | Trio #15 — Pizza Lasagne | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 24 | Trios #1 à #18 | Trio #16 — Lasagne + salade du chef + breuvage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 25 | Trios #1 à #18 | Trio #17 — Spaghetti + salade du chef + breuvage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 26 | Trios #1 à #18 | Trio #18 — Deux salades protéinées + 2 breuvages | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 27 | Family Combos | Tacos Trio Familiale | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 28 | Family Combos | 4 Assiettes Libanais au Choix | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 29 | Family Combos | 4 Pita Libanais Trio au Choix | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 30 | Pizza | Pizza Napolitaine | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 31 | Pizza | Pizza Végétarienne | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 32 | Pizza | Pizza Toute Garnie | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 33 | Pizza | Pizza Pepperonata | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 34 | Pizza | Pizza Poulet | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 35 | Pizza | Pizza Bacon | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 36 | Pizza | Pizza Shawarma | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 37 | Pizza | Pizza Shish Taouk | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 38 | Pizza | Pizza Tacos | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 39 | Pizza | Pizza Gyros | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 40 | Pizza | Pizza Philly Steak | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 41 | Pizza | Pain Magique | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 42 | Pizza | Pain Magique Fromage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 43 | Double 2x Pizza | 2x Pizza Petite 10" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 44 | Double 2x Pizza | 2x Pizza Moyenne 12" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 45 | Double 2x Pizza | 2x Pizza Large 14" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 46 | Promo Pizza | Combo A — Pizza Petite 10" + petite poutine | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 47 | Promo Pizza | Combo B — Pizza Moyenne 12" + moyenne poutine | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 48 | Promo Pizza | Combo C — Pizza Large 14" + grande poutine | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 49 | Promo Pizza | Combo #1 — Pizza Bambino + 2 Pilons Frit + salade et sauce + frite + Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 50 | Promo Pizza | Combo #2 — Pizza Petite + 3 Pilons Frit + salade et sauce + frite + 2 Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 51 | Promo Pizza | Combo #3 — Pizza Moyenne + 4 Pilons Frit + salade et sauce + frite + 4 canettes de Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 52 | Promo Pizza | Combo #4 — Pizza Large + 5 Pilons Frit + salade et sauce + frite + 4 canettes de Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 53 | Promo Pizza | Combo #5 — Pizza Bambino + 10 ailes ou 12 croquettes + 1 Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 54 | Promo Pizza | Combo #6 — Pizza Petite + 12 ailes ou 15 croquettes + 2 Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 55 | Promo Pizza | Combo #7 — Pizza Moyenne + 15 ailes ou 18 croquettes + 4 canettes de Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 56 | Promo Pizza | Combo #8 — Pizza Large + 20 ailes ou 25 croquettes + 4 canettes de Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 57 | Promo Pizza | Combo #9 — Pizza Bambino + sous-marin + Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 58 | Promo Pizza | Combo #10 — Pizza Petite + sous-marin + Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 59 | Promo Pizza | Combo #11 — Pizza Moyenne + sous-marin + Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 60 | Promo Pizza | Combo #12 — Pizza Large + sous-marin + Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 61 | Promo Pizza | 2 Pizzas COMBO DELUXE — 2x Bambino | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 62 | Promo Pizza | 2 Pizzas COMBO DELUXE — 2x Petite | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 63 | Promo Pizza | 2 Pizzas COMBO DELUXE — 2x Moyenne | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 64 | Promo Pizza | 2 Pizzas COMBO DELUXE — 2x Large | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 65 | Menu promotionnel | Promo — Une pizza large 14" (emporter seulement) | DISPLAY_ONLY_PHONE |
| 66 | Menu promotionnel | Promo — Repas familial (emporter seulement) | DISPLAY_ONLY_PHONE |
| 67 | Menu promotionnel | Promo — Super familial (emporter seulement) | DISPLAY_ONLY_PHONE |
| 68 | Sous-Marins | Sous-marin Pepperoni — 7" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 69 | Sous-Marins | Sous-marin Pepperoni — 14" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 70 | Sous-Marins | Sous-marin Shawarma — 7" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 71 | Sous-Marins | Sous-marin Shawarma — 14" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 72 | Sous-Marins | Sous-marin Shish Taouk — 7" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 73 | Sous-Marins | Sous-marin Shish Taouk — 14" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 74 | Sous-Marins | Sous-marin Steak — 7" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 75 | Sous-Marins | Sous-marin Steak — 14" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 76 | Sous-Marins | Sous-marin Poulet — 7" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 77 | Sous-Marins | Sous-marin Poulet — 14" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 78 | Sous-Marins | Sous-marin Gyros — 7" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 79 | Sous-Marins | Sous-marin Gyros — 14" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 80 | Sous-Marins | Sous-marin Tacos — 7" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 81 | Sous-Marins | Sous-marin Tacos — 14" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 82 | Sous-Marins | Sous-marin Végétarienne — 7" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 83 | Sous-Marins | Sous-marin Végétarienne — 14" | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 84 | FRITES/POUTINES | Frites Maison | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 85 | FRITES/POUTINES | Poutine classique | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 86 | FRITES/POUTINES | Poutine Tacos | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 87 | FRITES/POUTINES | Poutine Toute Garnie | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 88 | FRITES/POUTINES | Poutine Gyros | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 89 | FRITES/POUTINES | Poutine Italienne | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 90 | FRITES/POUTINES | Poutine Steak | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 91 | FRITES/POUTINES | Poutine Shish Taouk | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 92 | FRITES/POUTINES | Poutine Hot-dog | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 93 | FRITES/POUTINES | Poutine Bacon | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 94 | FRITES/POUTINES | Frites Sauce | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 95 | FRITES/POUTINES | Frites Michigan | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 96 | FRITES/POUTINES | Poutine Shawarma | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 97 | Casse-Croûte | Big Matt | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 98 | Casse-Croûte | Rondelles d'oignon | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 99 | Casse-Croûte | Hot-dog Toasté | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 100 | Casse-Croûte | Samoussa 2(MCX) | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 101 | Casse-Croûte | Empanadas | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 102 | Casse-Croûte | Végé Burger | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 103 | Casse-Croûte | Burger Poulet | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 104 | Casse-Croûte | Burger Poisson | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 105 | Casse-Croûte | Philly Burger | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 106 | Casse-Croûte | Sloppy Joe | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 107 | Casse-Croûte | Hot-dog Vapeur | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 108 | Casse-Croûte | Hot-dog Michigan | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 109 | Casse-Croûte | Hot-dog Suprême | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 110 | Casse-Croûte | Pâté jamaïcain | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 111 | Casse-Croûte | Hamburger | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 112 | Casse-Croûte | Cheeseburger | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 113 | Pita / Wrap / Assiette | Pita / Wrap Shish Taouk | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 114 | Pita / Wrap / Assiette | Pita / Wrap Viande Tacos | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 115 | Pita / Wrap / Assiette | Pita / Wrap Souvlaki Porc | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 116 | Pita / Wrap / Assiette | Pita / Wrap Shawarma | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 117 | Pita / Wrap / Assiette | Pita / Wrap Gyros | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 118 | Pita / Wrap / Assiette | Pita / Wrap Souvlaki Poulet | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 119 | Pita / Wrap / Assiette | Pita / Wrap Végétarien | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 120 | Pita / Wrap / Assiette | Assiette Shawarma | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 121 | Pita / Wrap / Assiette | Assiette Shish Taouk | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 122 | Pita / Wrap / Assiette | Assiette Viande Tacos | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 123 | Pita / Wrap / Assiette | Assiette Gyros | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 124 | Pita / Wrap / Assiette | Assiette Souvlaki Porc | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 125 | Pita / Wrap / Assiette | Assiette Souvlaki Poulet | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 126 | Pita / Wrap / Assiette | Assiette Végétarien | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 127 | Pita / Wrap / Assiette | Assiette Mixte — Shish Taouk & Shawarma | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 128 | Pita / Wrap / Assiette | Pita / Wrap Mixte — Shish Taouk & Shawarma | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 129 | Pita / Wrap / Assiette | Brochette de Poulet | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 130 | Pita / Wrap / Assiette | Brochette de Porc | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 131 | Salades | Salade Grecque | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 132 | Salades | Salade Steak | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 133 | Salades | Salade Shish Taouk | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 134 | Salades | Salade Shawarma | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 135 | Salades | Salade Poulet | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 136 | Salades | Salade Gyros | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 137 | Salades | Salade César | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 138 | Salades | Salade Maison | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 139 | Mexicain | Nachos Steak | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 140 | Mexicain | Quesadillas Steak | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 141 | Mexicain | Tacos Boeuf (Viande Hache) | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 142 | Mexicain | Quesadillas Bœuf | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 143 | Mexicain | Quesadillas Poulet | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 144 | Mexicain | Nachos Bœuf | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 145 | Mexicain | Nachos Poulet | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 146 | Mexicain | Tacos Haricots Noir | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 147 | Mexicain | Tacos Poulet | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 148 | Mexicain | Tacos Steak | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 149 | Mexicain | Quesadillas Haricots Noirs | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 150 | Mexicain | Burritos Haricots Noirs | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 151 | Mexicain | Burritos Bœuf | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 152 | Mexicain | Burritos Poulet | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 153 | Mexicain | Burritos Steak | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 154 | Mexicain | Nachos Haricots Noirs | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 155 | Mexicain | Nachos Fromage en Sauce | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 156 | Spaghetti / Lasagne | Lasagne | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 157 | Spaghetti / Lasagne | Spaghetti gratinée | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 158 | Spaghetti / Lasagne | Spaghetti régulière | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 159 | Desserts | Gâteau Nutella | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 160 | Desserts | Cheesecake Oreo | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 161 | Desserts | Gâteau Skor | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 162 | Desserts | Gâteau Oréo | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 163 | Desserts | Gâteau Citron | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 164 | Desserts | Gâteau Carotte | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 165 | Desserts | Gâteau Amaretto | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 166 | Desserts | Gâteau Ferrero Rocher | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 167 | Desserts | Gâteau Red Velvet | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 168 | Desserts | Cheesecake Fraise | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 169 | Desserts | Cheesecake Amaretto | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 170 | Desserts | Cheesecake Pistache | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 171 | Desserts | Crêpe | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 172 | Desserts | Gaufre | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 173 | Desserts | Gâteau entier — au choix | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 174 | Desserts | Cheesecake entier — au choix | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 175 | Breuvages | Slush | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 176 | Breuvages | Root Beer | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 177 | Breuvages | 7UP | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 178 | Breuvages | Orange Crush | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 179 | Breuvages | Cream Soda | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 180 | Breuvages | Ginger Ale | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 181 | Breuvages | Coca-Cola / Coke | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 182 | Breuvages | Bouteille d'eau | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 183 | Breuvages | Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 184 | Breuvages | Diet Pepsi | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 185 | EXTRA | (1) PILON DE POULET | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 186 | EXTRA | (1) AIL DE POULET | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 187 | EXTRA | SALADE DE CHOUX | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 188 | EXTRA | (2) FROMAGE FETA | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 189 | EXTRA | Sauce extra | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 190 | EXTRA | Extra garniture — salades | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 191 | EXTRA | Extra sauce — burgers | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 192 | EXTRA | Extra pizza — Fromage | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 193 | EXTRA | Extra pizza — Garniture | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 194 | EXTRA | Extra pizza — Viande | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 195 | EXTRA | Substitution — petite poutine | ONLINE_VISIBLE_ORDERABLE_CANDIDATE |
| 196 | Bol Choix du Chef | Bol Choix du Chef — Salade régulière | EXCLUDED_ONLINE_MARKETING |
| 197 | Bol Choix du Chef | Bol Choix du Chef — Salade César | EXCLUDED_ONLINE_MARKETING |
| 198 | Bol Choix du Chef | Bol Choix du Chef — Salade grecque | EXCLUDED_ONLINE_MARKETING |

## 5. Gates avant toute modification de catalogue

1. Geler ce manifeste 198 lignes avec validation propriétaire; confirmer explicitement que les 3 promos emporter sont visibles mais non commandables et que seuls les 3 bols sont hors menu en ligne.
2. Ajouter pour chaque ligne la correspondance Clover autorisée : item ID, nom exact, prix base, options/modificateurs et lieux. Ne pas appeler d'API marchand en écriture.
3. Comparer ensuite le candidat OOEUF au manifeste approuvé : présence, nom, prix, options, catégorie, visibilité et orderability. Les variantes de libellé doivent être revues manuellement; ne pas conclure « manquant » sur une simple différence de texte.
4. Traiter `CLEAN WATER` et `Cheesecake CHOCOLAT CHIPS` dans le même changement contrôlé que les lignes manquantes, afin d'atteindre exactement la cible approuvée plutôt que de modifier le total par petits correctifs isolés.
5. Seulement après cette réconciliation : tests hors ligne, CI exact-head, puis recette staging isolée selon `docs/ISOLATED-STAGING-TEST-PREP.md`. Aucun merge/déploiement sans autorisation séparée.

## 6. Non-actions confirmées

Aucun courriel, achat, reset, déconnexion, commande, paiement, écriture Clover/provider, donnée client, DNS, base de production, secret, merge ou déploiement n'a été effectué pour produire ce manifeste.
