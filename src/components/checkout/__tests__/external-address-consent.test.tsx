import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { DeliveryDetails } from "@/components/checkout/delivery-details";

vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    t: (en: string) => en,
    savedAddresses: [],
    removeSavedAddress: vi.fn(),
  }),
}));

describe("explicit third-party address lookups", () => {
  it("does not load a map or request suggestions before the customer clicks", () => {
    const html = renderToStaticMarkup(
      <DeliveryDetails
        value={{
          street: "100 Test Street",
          unit: "",
          city: "Montréal",
          postalCode: "H3X 2B6",
          instructions: "",
          lat: null,
          lng: null,
        }}
        onChange={() => undefined}
        location={null}
        highlight={false}
      />,
    );

    expect(html).toContain("Find address suggestions");
    expect(html).toContain("Show map with Google Maps");
    expect(html).toContain("coordinates are sent to OpenStreetMap/Nominatim");
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain('role="listbox"');
  });
});
