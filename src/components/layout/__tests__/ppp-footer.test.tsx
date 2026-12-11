import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getBrand } from "@/config/brands";
import { locationBySlug } from "@/config/locations";
import { PPPHeader } from "@/components/layout/ppp-header";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { LocationSheet } from "@/components/layout/location-sheet";
import { PPPFooter } from "@/components/layout/ppp-footer";

let language: "fr" | "es" = "fr";
afterEach(() => {
  language = "fr";
});

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
vi.mock("@/context/brand", () => ({
  useBrand: () => getBrand("ppp"),
  useOrderingChannels: () => [],
}));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    lang: language,
    locationSheetOpen: true,
    t: (en: string, fr: string, es?: string) => (language === "fr" ? fr : (es ?? en)),
    tr: (key: string) => key,
  }),
  useSelectedRestaurantLocation: () => locationBySlug("ndg"),
}));

describe("location-specific footer", () => {
  it("shows the selected NDG store and its direct order link by default", () => {
    const html = renderToStaticMarkup(<PPPFooter />);
    expect(html).toContain("Somerled");
    expect(html).toContain('href="/order"');
    expect(html).not.toContain("34525477");
  });

  it("hides direct ordering even if the switch is on for an unpublished menu", () => {
    const sl = locationBySlug("saint-leonard")!;
    const store = { ...sl, ordering: { ...sl.ordering, direct: true } };
    const html = renderToStaticMarkup(<PPPFooter pageLocation={store} />);
    expect(html).toContain("Commande en ligne indisponible");
    expect(html).not.toContain('href="/order"');
  });

  it("does not send Saint-Léonard visitors to the selected NDG store", () => {
    const sl = locationBySlug("saint-leonard")!;
    const html = renderToStaticMarkup(<PPPFooter pageLocation={sl} />);
    expect(html).toContain(sl.address);
    expect(html).toContain("Commande en ligne indisponible");
    expect(html).not.toContain('href="/order"');
    expect(html).not.toMatch(/Somerled|Notre-Dame-de-Grâce|O’oeuf Direct|ubereats|doordash/i);
  });
});

describe("location selection and navigation", () => {
  it("distinguishes open locations without direct ordering from closed ones", () => {
    const html = renderToStaticMarkup(<LocationSheet />);
    expect(html).toContain("Saint-Léonard");
    expect(html).toContain("Voir les détails");
    expect(html).not.toContain("Cet emplacement est fermé");
  });

  it("keeps the Spanish store picker in Spanish for both restaurants", () => {
    language = "es";
    const html = renderToStaticMarkup(<LocationSheet />);
    for (const label of ["Sucursales abiertas", "Para recoger", "Ver detalles", "Cómo llegar"]) {
      expect(html).toContain(label);
    }
    expect(html).not.toMatch(/Choose a location|Directions|View details|Delivery|Open locations/);
  });

  it("does not route a location detail page to another kitchen", () => {
    const store = locationBySlug("saint-leonard")!;
    const html = renderToStaticMarkup(
      <>
        <PPPHeader pageLocation={store} />
        <MobileOrderBar pageLocation={store} />
      </>,
    );
    expect(html).toContain("Saint-Léonard");
    expect(html).toContain("navigation.chooseLocation");
    expect(html).not.toMatch(
      /NDG|Notre-Dame-de-Grâce|navigation.orderNow|navigation.otherWaysToOrder/,
    );
    expect(html).not.toContain('href="/order"');
    expect(html).toContain('href="/locations"');
    expect(renderToStaticMarkup(<MobileOrderBar />)).toContain('href="/order"');
  });
});
