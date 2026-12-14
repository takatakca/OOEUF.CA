import { categories, menuItems, type MenuItem } from "@/data/menu";

// The owner-approved storefront uses the full published NDG menu. Featured brand rails are separate;
// they must not restrict the customer-facing catalogue. A product still needs a real Clover item mapping.
const hubItems = menuItems.filter((item) => item.cloverItemId);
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
