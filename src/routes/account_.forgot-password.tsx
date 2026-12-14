import { createFileRoute } from "@tanstack/react-router";
import { ForgotPasswordPage } from "@/components/account/forgot-password-page";
import { backendEnabled } from "@/lib/customer/repositories";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/account_/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset your O’oeuf password | O’oeuf déjeuner NDG" },
      {
        name: "description",
        content: backendEnabled
          ? "Request a secure password reset link for your O’oeuf customer account."
          : "O’oeuf account recovery is not available yet.",
      },
      { property: "og:title", content: "Reset your O’oeuf password" },
      {
        property: "og:description",
        content: backendEnabled
          ? "Request a secure password reset link."
          : "Account recovery is not available yet.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/account/forgot-password") }],
  }),
  component: ForgotPasswordPage,
});
