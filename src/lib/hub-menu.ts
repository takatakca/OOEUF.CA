import { categories, menuItems, type MenuItem } from "@/data/menu";

// The owner-approved storefront uses all currently mapped Clover products. Featured brand rails are separate;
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
    .sort((a, b) => a.sortOrder - b.sortOrder);
}
