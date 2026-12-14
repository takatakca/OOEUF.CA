import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { StayInTheLoop } from "@/components/marketing/stay-in-the-loop";
import { CallbackSheet } from "@/components/support/callback-sheet";
import { Route as ForgotPasswordRoute } from "@/routes/account_.forgot-password";

vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    t: (_en: string, fr: string) => fr,
  }),
}));

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
  createFileRoute: () => (options: unknown) => ({ options }),
}));

vi.mock("@/components/account/auth-shell", () => ({
  AuthShell: ({
    title,
    intro,
    children,
  }: {
    title: ReactNode;
    intro?: string;
    children: ReactNode;
  }) => (
    <section>
      <h1>{title}</h1>
      <p>{intro}</p>
      {children}
    </section>
  ),
}));

vi.mock("@/components/ui/sheet", () => {
  const Wrapper = ({ children }: { children: ReactNode }) => <div>{children}</div>;
  return {
    Sheet: Wrapper,
    SheetTrigger: Wrapper,
    SheetContent: Wrapper,
    SheetHeader: Wrapper,
    SheetTitle: Wrapper,
    SheetDescription: Wrapper,
  };
});

describe("unavailable services do not solicit personal data", () => {
  it("does not render an email form or a subscription action", () => {
    const html = renderToStaticMarkup(<StayInTheLoop />);
    expect(html).toContain("Les abonnements ne sont pas encore disponibles");
    expect(html).not.toMatch(/<input|<form|<button/);
  });

  it("does not request an email for account recovery while accounts are disabled", () => {
    const Page = ForgotPasswordRoute.options.component!;
    const html = renderToStaticMarkup(<Page />);
    expect(html).toContain("Récupération de compte indisponible");
    expect(html).not.toMatch(/<input|<form|type="submit"/);
  });

  it("offers only the requested location's phone instead of a callback form", () => {
    const html = renderToStaticMarkup(<CallbackSheet defaultLocationSlug="saint-leonard" />);
    expect(html).toContain("Service de rappel indisponible");
    expect(html).toContain("Saint-Léonard");
    expect(html).toContain("tel:");
    expect(html).not.toMatch(/<input|<form|<textarea|Notre-Dame-de-Grâce/);
  });

  it("does not silently redirect an unknown callback location to another restaurant", () => {
    const html = renderToStaticMarkup(<CallbackSheet defaultLocationSlug="unknown" />);
    expect(html).toContain("Les coordonnées ne sont pas disponibles ici");
    expect(html).not.toContain("tel:");
  });
});
