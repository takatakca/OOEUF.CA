/**
 * Single customer-facing registry of every external O’oeuf destination.
 *
 * Canonical business truth (address / phone / brand) lives in
 * `src/config/business.ts`. Nothing here may override it: marketplaces and
 * directories are links, never authority.
 */

import { DEFAULT_BRAND_ID, getBrand, orderLinkUrl } from "@/config/brands";

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

/** Strips marketing/tracking params while keeping the store path intact. */
function clean(url: string) {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) {
      if (/^(srsltid|utm_|_t$|_r$|mibextid|pl$|fbclid|gclid|s$|t$)/i.test(key)) {
        u.searchParams.delete(key);
      }
    }
    return u.toString().replace(/\?$/, "");
  } catch {
    return url;
  }
}

// O’oeuf order links (config/brands.ts, hub brand kitchens). Only links marked live there are used.
const HUB_ORDER_LINKS =
  getBrand(DEFAULT_BRAND_ID).kitchens.find((k) => k.kitchen === "ndg")?.orderLinks ?? [];
const hubLink = (platform: "ubereats" | "doordash") => {
  const link = HUB_ORDER_LINKS.find((l) => l.platform === platform && l.live);
  return link ? orderLinkUrl(link, "en") : null;
};
const UBER_URL = hubLink("ubereats");
const DOORDASH_URL = hubLink("doordash");

export const orderingChannels: OrderingChannelConfig[] = [
  ...(UBER_URL
    ? [
        {
          id: "uber_eats" as const,
          name: "Uber Eats",
          orderingUrl: UBER_URL,
          supportUrl: "https://help.uber.com/ubereats",
          trackingUrl: "https://www.ubereats.com/orders",
          logo: "/brands/uber-eats.svg",
          labelEn: "Order on Uber Eats",
          labelFr: "Commander sur Uber Eats",
        },
      ]
    : []),
  ...(DOORDASH_URL
    ? [
        {
          id: "doordash" as const,
          name: "DoorDash",
          orderingUrl: DOORDASH_URL,
          supportUrl: "https://help.doordash.com/en-ca/consumers",
          trackingUrl: "https://www.doordash.com/orders/",
          logo: "/brands/doordash.svg",
          labelEn: "Order on DoorDash",
          labelFr: "Commander sur DoorDash",
        },
      ]
    : []),
];

const channelUrl = (id: OrderingChannelConfig["id"]) =>
  orderingChannels.find((c) => c.id === id)?.orderingUrl ?? null;

export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: channelUrl("uber_eats"),
    doorDash: channelUrl("doordash"),
    skip: null as string | null,
  },
  /** O’oeuf social accounts are not confirmed yet: null = hidden, never another brand’s account. */
  social: {
    facebook: null as string | null,
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    x: null as string | null,
  },
  discovery: {
    google: "https://www.google.com/maps?cid=8027317480379740171",
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
  },
  /** No legacy O’oeuf destinations recorded. */
  legacy: {
    yelpMontrealNord: null as string | null,
    trustindexMontrealNord: null as string | null,
    tripadvisorLegacy: null as string | null,
    tooGoodToGoMontrealNord: null as string | null,
    orderOnlineHochelaga: null as string | null,
    setmoreMontrealNord: null as string | null,
  },
};

/** Brand social profiles safe to publish in structured data (confirmed ones only). */
export const currentBrandSameAs: string[] = [
  externalPresence.social.facebook,
  externalPresence.social.facebookNdg,
  externalPresence.social.instagram,
  externalPresence.social.tiktok,
  externalPresence.social.x,
].filter((u): u is string => Boolean(u));
