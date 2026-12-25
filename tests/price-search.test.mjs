// node --test tests/price-search.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { MEDICAL_PRICE_ITEMS } from "../src/data/medical-prices.ts";
import { priceFilter, priceSearchIndex } from "../src/lib/price-search.ts";

const rows = MEDICAL_PRICE_ITEMS.map(({ id, officialNameUk, noteUk, priceUah }) => ({
  id,
  index: priceSearchIndex(id, officialNameUk, noteUk ?? "", String(priceUah)),
}));

function search(query) {
  const matches = priceFilter(query);
  return rows.filter(({ index }) => matches(index)).map(({ id }) => id);
}

test("reset and punctuation keep the complete tariff visible", () => {
  for (const query of ["", "  ", "—?"]) {
    assert.equal(search(query).length, MEDICAL_PRICE_ITEMS.length);
  }
  assert.deepEqual(search("xyzxyz"), []);
});

test("searches official names, notes and prices in any order", () => {
  assert.deepEqual(search("  ДИТЯЧА  первинна "), [4]);
  assert.deepEqual(search("дітей 600"), [5]);
  assert.deepEqual(search("окуляри"), [20, 21]);
  assert.deepEqual(search("очний тиск"), [2, 10, 19]);
  assert.deepEqual(search("акційний"), [2]);
  assert.deepEqual(search("1 200 грн"), [28]);
  assert.ok(!search("200 UAH").includes(28));
  assert.deepEqual(search("м'якими"), [23]);
  assert.deepEqual(search("інʼєкція"), [28]);
});

test("handles accents, partial words and hyphens across all locales", () => {
  assert.deepEqual(search("eye pressure"), [2, 10, 19]);
  assert.deepEqual(search("ocny tlak"), [2, 10, 19]);
  assert.deepEqual(search("szemuveg"), [20, 21]);
  assert.ok(priceFilter("kontrolna konz")(priceSearchIndex(6, "Kontrolná konzultácia")));
  assert.ok(priceFilter("follow up")(priceSearchIndex(5, "Follow-up pediatric consultation")));
});
