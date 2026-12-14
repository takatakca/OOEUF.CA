import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

function readRoute(name: string): string {
  return readFileSync(new URL(`../../../routes/${name}`, import.meta.url), "utf8");
}

describe("order history access messaging", () => {
  it("explains that a phone number filters orders but does not authorize access", () => {
    for (const name of ["track.tsx", "support.order.tsx"]) {
      const source = readRoute(name);
      expect(source).toContain("The phone number is a filter, not proof of access.");
      expect(source).toContain("Le numéro de téléphone est un filtre, pas une preuve d'accès.");
    }
  });

  it("explains the supported access methods in the three supported languages", () => {
    const support = readRoute("support.order.tsx");
    expect(support).toContain("Por privacidad, esta búsqueda solo muestra pedidos");
    expect(support).toContain("Use el mismo navegador con el que hizo el pedido");
  });
});
