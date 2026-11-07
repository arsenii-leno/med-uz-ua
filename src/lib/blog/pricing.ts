import {
  DIAGNOSTIC_METHODS,
  type DiagnosticMethodCode,
} from "../../data/diagnostic-methods";
import {
  MEDICAL_PRICE_ITEMS,
  type CanonicalMedicalPriceItem,
  type MedicalPriceId,
} from "../../data/medical-prices";
import type { ArticleEntry } from "./index";

/**
 * Render-time price resolution. Article frontmatter stores identifiers only;
 * amounts are looked up here from the approved price list on every build, so
 * content never repeats (and never drifts from) an official price.
 */

const priceItemsById = new Map<number, CanonicalMedicalPriceItem>(
  MEDICAL_PRICE_ITEMS.map((item) => [item.id, item]),
);

export function getPriceItem(id: MedicalPriceId): CanonicalMedicalPriceItem {
  const item = priceItemsById.get(id);
  if (item === undefined) {
    throw new Error(
      `Medical price ID ${String(id)} is referenced by an article but missing from src/data/medical-prices.ts.`,
    );
  }
  return item;
}

export interface ResolvedDiagnosticMethod {
  readonly code: DiagnosticMethodCode;
  readonly name: string;
  readonly description: string;
  readonly price?: CanonicalMedicalPriceItem;
}

export interface ResolvedArticlePricing {
  readonly target: CanonicalMedicalPriceItem;
  readonly methods: readonly ResolvedDiagnosticMethod[];
}

export function resolveArticlePricing(
  article: ArticleEntry,
): ResolvedArticlePricing {
  return {
    target: getPriceItem(article.data.target_price_id),
    methods: article.data.diagnostic_methods.map((method) => {
      const definition = DIAGNOSTIC_METHODS[method.code];
      return {
        code: method.code,
        name: method.name ?? definition.name,
        description: method.description,
        ...(definition.priceId === undefined
          ? {}
          : { price: getPriceItem(definition.priceId) }),
      };
    }),
  };
}
