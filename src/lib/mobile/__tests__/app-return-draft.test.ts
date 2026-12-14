import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { appReturnUrls } from "@/lib/integration/providers/clover/orders";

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
    const html = readFileSync(
      new URL("../../../../public/app-return.html", import.meta.url),
      "utf8",
    );
    expect(html).toContain("/^ord_[A-Za-z0-9_-]{5,80}$/");
    expect(html).toContain("montrealhub://order/");
    expect(html).toContain("paid=1 query flag is not proof of payment");
    expect(html).toContain("server-confirmed status");
    expect(html).toContain("noindex,nofollow,noarchive");
  });
});
