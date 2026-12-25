import type { MedicalPriceId } from "../data/medical-prices";

// Match everyday terms without changing the names in the approved price list.
// Only the index for the current page is rendered. Searches stay in the browser.
const children = "діти дитина дитині для дітей дитини дитяча дитячий дітям child kids paediatric deti detské detský gyerek gyermek";
const adults = "дорослим дорослий для дорослих доросла adult adults dospelí dospelých felnőtt";
const pressure = "вот очний тиск вимірювання очного тиску внутрішньоочний iop eye pressure očný tlak očného tlaku vnútroočný szemnyomás";
const fundus = "огляд очного дна очне дно сітківка сітківки fundus retina očné pozadie sietnica szemfenék";
const glasses = "окуляри рецепт на окуляри glasses spectacles okuliare okuliarov szemüveg";
const lenses = "контактні лінзи контактних лінз contacts contact lenses kontaktné šošovky kontaktných šošoviek kontaktlencse";

const aliases: Partial<Record<MedicalPriceId, string>> = {
  1: "Мирослава Леньо головна лікарка головної лікарки Lenyo Leňo",
  2: pressure,
  3: adults,
  4: children,
  5: children,
  6: adults,
  9: "перевірка зору гострота гостроти зору vision test sight test kontrola zraku látásvizsgálat",
  10: pressure,
  13: fundus,
  14: fundus,
  15: fundus,
  16: fundus,
  19: pressure,
  20: glasses,
  21: glasses,
  22: lenses,
  23: lenses,
  27: "сльоза сльози schirmer",
  33: "сухе око сухість очей сухі очі dry eyes suché oko száraz szem szemszárazság",
};

export function normalizePriceSearch(value: string): string {
  return value.toLowerCase()
    .replace(/(\d)[\s\u202f]+(?=\d{3}\b)/gu, "$1")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/['’ʼ‘\x60]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function priceSearchIndex(id: MedicalPriceId, ...labels: string[]): string {
  return normalizePriceSearch([...labels, aliases[id] ?? ""].join(" "));
}

export function priceFilter(query: string): (index: string) => boolean {
  const terms = normalizePriceSearch(query).split(" ").filter(
    (term) => term && term !== "грн" && term !== "uah",
  );
  return (index) => terms.every((term) =>
    /^\d+$/.test(term) ? index.split(" ").includes(term) : index.includes(term),
  );
}
