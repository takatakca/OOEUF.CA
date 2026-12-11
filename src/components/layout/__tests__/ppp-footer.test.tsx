import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { getBrand } from "@/config/brands";
import { locationBySlug } from "@/config/locations";
import { PPPFooter } from "@/components/layout/ppp-footer";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
vi.mock("@/context/brand", () => ({ useBrand: () => getBrand("ppp") }));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    lang: "fr",
    t: (_en: string, fr: string) => fr,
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
