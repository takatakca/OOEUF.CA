import { brandDishIds, DEFAULT_BRAND_ID, getBrand } from "@/config/brands";
import { categories, menuItems, type MenuItem } from "@/data/menu";

// Membership is explicit. A missing rail or Clover mapping must never expose the shared catalogue.
const cloverIds = new Set(brandDishIds(getBrand(DEFAULT_BRAND_ID)));
const hubItems = menuItems.filter((item) => item.cloverItemId && cloverIds.has(item.cloverItemId));
const hubSiteIds = new Set(hubItems.map((item) => item.id));

export function isHubItemId(itemId: string): boolean {
  return hubSiteIds.has(itemId);
}

export function hubItemsFor(locationId: string | null): MenuItem[] {
  return hubItems.filter(
    (item) => item.isAvailable && (locationId === null || item.locationIds.includes(locationId)),
  );
}

export function hubCategoriesFor(locationId: string | null) {
  const visible = new Set(hubItemsFor(locationId).map((item) => item.categoryId));
  return categories
    .filter((category) => visible.has(category.id))
    .map((category) => {
      // The shared category advertises standalone fries and thirteen poutines.
      if (category.id !== "cat-fries-poutine") return category;
      return {
        ...category,
        nameEn: "Poutines",
        nameFr: "Poutines",
        nameEs: "Poutines",
        descriptionEn: "Classic and bacon poutine.",
        descriptionFr: "Poutine classique et poutine au bacon.",
        descriptionEs: "Poutine clásica y poutine con tocino.",
      };
    })
    .sort((a, b) => a.sortOrder - b.sortOrder);
}
