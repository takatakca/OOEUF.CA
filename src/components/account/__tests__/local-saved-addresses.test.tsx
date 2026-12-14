import { readFileSync } from "node:fs";
import { Children, isValidElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LocalSavedAddresses } from "@/components/account/local-saved-addresses";
import type { SavedAddress } from "@/context/ppp-store";

const addresses: SavedAddress[] = Array.from({ length: 5 }, (_, i) => ({
  id: `address-${i}`,
  street: `Test Street ${i}`,
  city: "Montréal",
  province: "QC",
  postalCode: "H3X 2B6",
  instructions: "PRIVATE TEST INSTRUCTIONS",
}));

let savedAddresses: SavedAddress[] = [];
const removeSavedAddress = vi.fn((id: string) => {
  savedAddresses = savedAddresses.filter((address) => address.id !== id);
});

vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    t: (en: string) => en,
    savedAddresses,
    removeSavedAddress,
  }),
}));

function findAction(node: ReactNode, label: string): (() => void) | undefined {
  for (const child of Children.toArray(node)) {
    if (
      !isValidElement<{
        children?: ReactNode;
        "aria-label"?: string;
        onClick?: () => void;
      }>(child)
    ) {
      continue;
    }
    if (child.type === "button" && child.props["aria-label"] === label) return child.props.onClick;
    const action = findAction(child.props.children, label);
    if (action) return action;
  }
  return undefined;
}

beforeEach(() => {
  savedAddresses = [...addresses];
  removeSavedAddress.mockClear();
});

describe("browser-local address controls", () => {
  it("offers deletion of all five legacy addresses to guests without showing instructions", () => {
    const html = renderToStaticMarkup(<LocalSavedAddresses />);
    for (const address of addresses) {
      expect(html).toContain(`Remove address: ${address.street}, H3X 2B6`);
    }
    expect(html).not.toContain("PRIVATE TEST INSTRUCTIONS");
    expect(html).not.toContain("Use address:");
  });

  it("removes only the selected address and does not select or submit it", () => {
    const onSelect = vi.fn();
    const view = LocalSavedAddresses({ onSelect });
    const action = findAction(view, "Remove address: Test Street 0, H3X 2B6");
    expect(action).toBeTypeOf("function");
    action?.();
    expect(removeSavedAddress).toHaveBeenCalledExactlyOnceWith("address-0");
    expect(onSelect).not.toHaveBeenCalled();
    expect(savedAddresses.map((address) => address.id)).toEqual(
      addresses.slice(1).map((a) => a.id),
    );
    expect(renderToStaticMarkup(<LocalSavedAddresses />)).not.toContain("Test Street 0");
  });

  it("allows explicit selection separately from removal in delivery checkout", () => {
    const onSelect = vi.fn();
    const action = findAction(
      LocalSavedAddresses({ onSelect }),
      "Use address: Test Street 4, H3X 2B6",
    );
    expect(action).toBeTypeOf("function");
    action?.();
    expect(onSelect).toHaveBeenCalledExactlyOnceWith(addresses[4]);
    expect(removeSavedAddress).not.toHaveBeenCalled();
  });

  it("does not render a panel when there are no saved addresses", () => {
    savedAddresses = [];
    expect(renderToStaticMarkup(<LocalSavedAddresses />)).toBe("");
  });

  it("keeps checkout submission free of implicit saved-address writes", () => {
    const source = readFileSync("src/routes/checkout.tsx", "utf8");
    expect(source).not.toContain("addSavedAddress");
    expect(source).toContain("window.location.assign(response.order.paymentUrl)");
  });
});
