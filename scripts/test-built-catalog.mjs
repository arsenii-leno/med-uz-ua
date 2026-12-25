// Run after astro build. The real Astro collection is loaded without contacting any external service.
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { page } from "../dist/_worker.js/pages/api/appointments.astro.mjs";

const { handleAppointmentRequest } = page();
const origin = "https://example.test";

test("every rendered product is accepted by the built fitting endpoint", async () => {
  const shop = await readFile(
    new URL("../dist/shop/index.html", import.meta.url),
    "utf8",
  );
  const products = [...shop.matchAll(/data-save="([^"]+)"/g)].map(
    ([, code]) => code,
  );
  assert.equal(products.length, 51);
  assert.equal(new Set(products).size, products.length);

  const submitted = [];
  const submit = (codes) =>
    handleAppointmentRequest(
      new Request(origin + "/api/appointments", {
        method: "POST",
        headers: { origin, "content-type": "application/json" },
        body: JSON.stringify({
          name: "Test User",
          phone: "+421901234567",
          website: "",
          elapsedMs: 2000,
          service: "optics",
          products: codes,
          time: "afternoon",
        }),
      }),
      async (lead) => {
        submitted.push(lead.products);
      },
    );

  assert.equal((await submit(products)).status, 200);
  assert.equal((await submit(["not-in-catalog"])).status, 400);
  assert.deepEqual(submitted, [products]);
});

test("all catalogue entries have localised names and descriptions", async () => {
  for (const locale of ["en", "sk", "hu"]) {
    const shop = await readFile(new URL(`../dist/${locale}/shop/index.html`, import.meta.url), "utf8");
    const cards = [...shop.matchAll(/<p class="description" lang="([^"]+)"[^>]*>([^<]+)<\/p>/g)];
    assert.equal(cards.length, 51);
    for (const [, lang, description] of cards) {
      assert.equal(lang, locale);
      assert.doesNotMatch(description, /\p{Script=Cyrillic}/u);
    }
    for (const [, id] of shop.matchAll(/data-save="([^"]+)"/g)) {
      const page = await readFile(new URL(`../dist/${locale}/shop/${id}/index.html`, import.meta.url), "utf8");
      const title = page.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1]?.trim();
      assert.ok(title, id);
      assert.doesNotMatch(title, /\p{Script=Cyrillic}/u);
    }
  }
});
