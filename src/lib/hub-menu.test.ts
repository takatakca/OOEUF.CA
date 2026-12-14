import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { brandDishIds, DEFAULT_BRAND_ID, getBrand, orderLinkUrl } from "@/config/brands";
import { NDG_LOCATION_ID } from "@/config/locations";
import { cloverPhotoIds } from "@/data/clover/photos.generated";
import { cloverSlotFor, cloverSnapshot } from "@/data/clover/overlay";
import { canAddCartLine, newLine, reconcileSavedCart, unitPriceFor } from "@/lib/cart";
import { isHubItemId } from "@/lib/hub-menu";
import { priceCloverCart } from "@/lib/integration/providers/clover/checkout";
import { getHubItem, menuRepository } from "@/lib/menu-repository";
import { menuSearchSuggestions, searchMenu } from "@/lib/search";
import { menuItems } from "@/data/menu";

const ndg = NDG_LOCATION_ID;
const other = "loc-saint-leonard";
const items = menuRepository.getItems(ndg);
const foreignId = "sous-marin-steak";

describe("O’oeuf public catalogue", () => {
  it("exposes every available owner-approved menu item with a Clover slot, not only the featured brand rail", () => {
    const expected = menuItems.filter(
      (item) => item.cloverItemId && item.isAvailable && item.locationIds.includes(ndg),
    );
    expect(brandDishIds(getBrand(DEFAULT_BRAND_ID))).toHaveLength(12);
    expect(menuItems.filter((item) => item.cloverItemId)).toHaveLength(174);
    expect(menuRepository.getItem("clean-water")).toBeNull();
    expect(menuRepository.getItem("cheesecake-chocolat-chips")).toBeNull();
    const catering = menuRepository.getItem("service-traiteur-noel");
    expect(catering?.cloverItemId).toBe("7X4NWSHNHSJTM");
    expect(catering?.isAvailable).toBe(true);
    expect(getHubItem("service-traiteur-noel", ndg)).toBe(catering);
    expect(items).toEqual(expected);
    expect(items.length).toBeGreaterThan(12);
    expect(menuRepository.getItems(null)).toEqual(items);
    expect(isHubItemId("not-a-menu-item")).toBe(false);
    expect(isHubItemId(foreignId)).toBe(true);
    const mapped = menuRepository.getItem(foreignId);
    expect(mapped).not.toBeNull();
    if (mapped?.isAvailable) expect(getHubItem(foreignId, ndg)).toBe(mapped);
    else expect(getHubItem(foreignId, ndg)).toBeNull();
    for (const item of items) {
      expect(isHubItemId(item.id)).toBe(true);
      expect(getHubItem(item.id, ndg)).toBe(item);
      expect(getHubItem(item.id, other)).toBeNull();
    }
  });

  it("ships both WebP sizes for the exact hub manifest", () => {
    const expected = brandDishIds(getBrand(DEFAULT_BRAND_ID));
    expect([...cloverPhotoIds].sort()).toEqual([...expected].sort());
    const dir = "public/menu/clover";
    const files = expected.flatMap((id) => [400, 1200].map((size) => `${id}-${size}.webp`));
    expect(
      readdirSync(dir)
        .filter((name) => name.endsWith(".webp"))
        .sort(),
    ).toEqual(files.sort());
    for (const name of files) {
      const bytes = readFileSync(`${dir}/${name}`);
      expect(bytes.toString("ascii", 0, 4)).toBe("RIFF");
      expect(bytes.toString("ascii", 8, 12)).toBe("WEBP");
      expect(bytes.readUInt32LE(4) + 8).toBe(bytes.length);
    }
  });

  it("limits typed and voice searches, category matches and suggestions to the active menu", () => {
    const categoryIds = new Set(menuRepository.getCategories(ndg).map((c) => c.id));
    expect(categoryIds.size).toBeGreaterThan(2);
    const poutineCategory = menuRepository
      .getCategories(ndg)
      .find((category) => category.id === "cat-fries-poutine");
    expect(poutineCategory?.nameFr).toBe("Frites & Poutines");
    expect(poutineCategory?.descriptionFr).toContain("treize poutines");
    for (const lang of ["en", "fr", "es"] as const) {
      const result = searchMenu("burger", { lang, locationId: ndg });
      expect(result.items.some((item) => item.id === "hamburger")).toBe(true);
      expect(result.items.every((item) => isHubItemId(item.id))).toBe(true);
      expect([...result.categories, ...result.related].every((c) => categoryIds.has(c.id))).toBe(
        true,
      );
      expect(searchMenu("pizza", { lang, locationId: ndg }).isEmpty).toBe(false);
      expect(searchMenu("poutine", { lang, locationId: other }).isEmpty).toBe(true);
    }
    for (const item of items) {
      const found = menuRepository.findMenuItems({
        query: item.nameFr,
        language: "fr",
        locationId: ndg,
      });
      expect(found).toContain(item);
      expect(found.every((entry) => isHubItemId(entry.id))).toBe(true);
    }
  });

  it("finds an in-scope dish for every home and overlay shortcut in all three languages", () => {
    for (const lang of ["fr", "en", "es"] as const) {
      const expected: Record<string, string[]> = {
        Poutine: ["poutine-classique", "poutine-bacon"],
        Burger: [
          "hamburger",
          "burger-poisson",
          "philly-burger",
          "cheeseburger",
          "big-matt",
          "sloppy-joe",
        ],
        "Hot dog": ["hot-dog-toaste", "hot-dog-michigan", "hot-dog-supreme"],
        "Onion rings": ["rondelles-d-oignon"],
      };
      const labels = menuSearchSuggestions.map((suggestion) => suggestion[lang]);
      expect(new Set(labels).size).toBe(Object.keys(expected).length);
      for (const suggestion of menuSearchSuggestions) {
        const label = suggestion[lang];
        const result = searchMenu(label, { lang, locationId: ndg });
        for (const id of expected[suggestion.en]!) {
          expect(
            result.items.some((item) => item.id === id),
            `${label}: ${id}`,
          ).toBe(true);
        }
        expect(result.items.every((item) => isHubItemId(item.id))).toBe(true);
      }
    }
  });

  it("excludes off-menu placements and filters offers by dish and location", () => {
    expect(menuRepository.getOffers(ndg).map((offer) => offer.itemId)).toEqual([
      "3-mcx-frites-sauce-salade-de-chou-pepsi",
      "4-mcx-frites-sauce-salade-de-chou-pepsi",
      "poutine-classique",
    ]);
    expect(menuRepository.getOffers(other)).toEqual([]);
    expect(menuRepository.getCategories(other)).toEqual([]);
    for (const rail of menuRepository.getCollections()) {
      expect(rail.itemIds.length).toBeGreaterThan(0);
      expect(rail.itemIds.every(isHubItemId)).toBe(true);
    }
  });

  it("drops a saved unknown product and keeps valid O’oeuf lines unchanged", () => {
    const valid = newLine(getHubItem("hot-dog-toaste")!, 1, "");
    const unknown = newLine({ ...items[0]!, id: "not-in-the-menu" }, 1, "");
    expect(reconcileSavedCart([valid, unknown], getHubItem, ndg)).toEqual({
      lines: [valid],
      removed: 1,
      updated: 0,
    });
  });

  it("matches snapshot checkout cents for each dish and every offered modifier individually", () => {
    for (const item of items) {
      const groups = item.modifierGroups ?? [];
      const base = Object.fromEntries(
        groups
          .filter((group) => (group.min ?? (group.required ? 1 : 0)) > 0)
          .map((group) => [
            group.id,
            group.choices
              .slice(0, group.min ?? 1)
              .map((choice) => choice.id)
              .join(","),
          ]),
      );
      const cases = [
        base,
        ...groups.flatMap((group) =>
          group.choices.map((choice) => {
            const minimum = group.min ?? (group.required ? 1 : 0);
            const selected = [
              choice.id,
              ...(base[group.id]?.split(",") ?? []).filter((id) => id !== choice.id),
            ];
            for (const candidate of group.choices) {
              if (selected.length >= Math.max(minimum, 1)) break;
              if (!selected.includes(candidate.id)) selected.push(candidate.id);
            }
            return { ...base, [group.id]: selected.slice(0, Math.max(minimum, 1)).join(",") };
          }),
        ),
      ];
      for (const selections of cases) {
        expect(canAddCartLine(item, 2, selections, ndg), item.id).toBe(true);
        const priced = priceCloverCart(
          [{ siteItemId: item.id, quantity: 2, notes: "", selections }],
          cloverSnapshot,
          cloverSlotFor,
        );
        if (!priced.ok) throw new Error(priced.detail);
        expect(priced.lines[0]?.cloverItemId).toBe(item.cloverItemId);
        expect(priced.subtotal, item.id).toBe(
          Math.round(unitPriceFor(item, selections)! * 100) * 2,
        );
      }
    }
  });

  it("matches the public NDG Uber Eats listing and keeps inactive channels fail-closed", () => {
    const brand = getBrand(DEFAULT_BRAND_ID);
    const ndgLinks = brand.kitchens.find((kitchen) => kitchen.kitchen === "ndg")?.orderLinks ?? [];
    const uber = ndgLinks.find((link) => link.platform === "ubereats");
    expect(uber).toBeDefined();
    if (!uber || uber.platform !== "ubereats") throw new Error("NDG Uber Eats link is missing");

    // Public listing checked 2026-12-13: the 20-character path id is the base64url
    // encoding of this store UUID; the listing itself still reports delivery unavailable.
    expect(orderLinkUrl(uber, "fr")).toBe(
      "https://www.ubereats.com/ca-fr/store/ooeufs-express-ndg/bLs3TMOiWVG4jBEUK9USGg",
    );
    expect(ndgLinks.find((link) => link.platform === "doordash")?.live).toBe(false);

    const saintLeonardLinks =
      brand.kitchens.find((kitchen) => kitchen.kitchen === "st-leonard")?.orderLinks ?? [];
    expect(saintLeonardLinks.every((link) => !link.live)).toBe(true);
  });
});
