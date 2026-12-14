import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { appReturnUrls } from "@/lib/integration/providers/clover/orders";

function readPublicDraft(name: string): string {
  return readFileSync(new URL(`../../../../public/${name}`, import.meta.url), "utf8");
}

describe("MontrealHub app return draft", () => {
  it("matches the documented success, failure and cancellation URL contract", () => {
    const urls = appReturnUrls("https://ooeuf.ca", "ord_abc12345");
    expect(urls.success).toBe(
      "https://ooeuf.ca/app-return.html?order=ord_abc12345&paid=1",
    );
    expect(urls.failure).toBe(
      "https://ooeuf.ca/app-return.html?order=ord_abc12345&payment=failed",
    );
    expect(urls.cancel).toBe(
      "https://ooeuf.ca/app-return.html?order=ord_abc12345&payment=cancelled",
    );
  });

  it("validates order references and never treats paid=1 as payment proof", () => {
    const html = readPublicDraft("app-return.html");
    expect(html).toContain("/^ord_[A-Za-z0-9_-]{5,80}$/");
    expect(html).toContain("montrealhub://order/");
    expect(html).toContain("paid=1 query flag is not proof of payment");
    expect(html).toContain("server-confirmed status");
    expect(html).toContain("noindex,nofollow,noarchive");
  });

  it("keeps the native-app handoff user initiated and encodes only a validated order id", () => {
    const html = readPublicDraft("app-return.html");
    const validation = html.indexOf("if (!validOrderId)");
    const revealLink = html.indexOf("openApp.hidden = false");
    const assignLink = html.indexOf(
      'openApp.href = "montrealhub://order/" + encodeURIComponent(orderId)',
    );

    expect(validation).toBeGreaterThan(-1);
    expect(revealLink).toBeGreaterThan(validation);
    expect(assignLink).toBeGreaterThan(revealLink);
    expect(html).toContain('order.textContent = "Order reference / Référence : " + orderId');
    expect(html).not.toMatch(/window\.location\s*=/);
    expect(html).not.toMatch(/location\.href\s*=/);
    expect(html).not.toMatch(/window\.open\s*\(/);
  });

  it("gives explicit cancellation and failure states priority over an untrusted paid flag", () => {
    const html = readPublicDraft("app-return.html");
    const cancelled = html.indexOf('if (payment === "cancelled")');
    const failed = html.indexOf('else if (payment === "failed")');
    const paidFlag = html.indexOf("else if (returnedWithPaidFlag)");

    expect(cancelled).toBeGreaterThan(-1);
    expect(failed).toBeGreaterThan(cancelled);
    expect(paidFlag).toBeGreaterThan(failed);
  });

  it("loads no external resource and submits nothing from the return draft", () => {
    const html = readPublicDraft("app-return.html");
    expect(html).not.toMatch(/<script\b[^>]*\bsrc\s*=/i);
    expect(html).not.toMatch(/<link\b[^>]*\bhref\s*=/i);
    expect(html).not.toMatch(/<img\b/i);
    expect(html).not.toMatch(/<form\b/i);
    expect(html).not.toMatch(/fetch\s*\(/);
    expect(html).not.toMatch(/XMLHttpRequest/i);
  });
});

describe("OOEUF legal review drafts", () => {
  for (const name of ["privacy.html", "data-deletion.html"]) {
    it(`${name} stays non-actionable, noindex and free of invented contact channels`, () => {
      const html = readPublicDraft(name);
      expect(html).toContain("noindex,nofollow,noarchive");
      expect(html).toMatch(/DRAFT|BROUILLON/i);
      expect(html).not.toMatch(/<form\b/i);
      expect(html).not.toMatch(/<input\b/i);
      expect(html).not.toMatch(/<script\b/i);
      expect(html).not.toMatch(/mailto:/i);
      expect(html).not.toMatch(/tel:/i);
      expect(html).not.toMatch(/https?:\/\//i);
    });
  }

  it("does not claim an active deletion service or automatic deletion", () => {
    const html = readPublicDraft("data-deletion.html");
    expect(html).toContain("does not accept deletion requests");
    expect(html).toContain("no active submission channel");
    expect(html).toContain("Never promise immediate or total deletion");
  });

  it("keeps privacy facts as explicit review placeholders rather than compliance claims", () => {
    const html = readPublicDraft("privacy.html");
    expect(html).toContain("NOT A PRIVACY POLICY");
    expect(html).toContain("TO CONFIRM");
    expect(html).toContain("TO INVENTORY");
    expect(html).toContain("TO REVIEW");
    expect(html).toContain("Aucune affirmation de conformité");
  });
});
