import type { SchemaContext } from "astro:content";
import { z } from "astro/zod";
import { DIAGNOSTIC_METHOD_CODES } from "../data/diagnostic-methods";
import {
  MEDICAL_PRICE_ITEMS,
  type MedicalPriceId,
} from "../data/medical-prices";
import {
  isArticleImagePath,
  REQUIRED_ALT_LOCATION,
} from "../lib/blog/images";
import {
  ARTICLE_SERVICE_IDS,
  ARTICLE_SERVICES,
  normalizeServicePath,
} from "../lib/blog/taxonomy";

/**
 * Frontmatter contract for patient-education articles
 * (`src/content/articles/**\/*.md`).
 *
 * Design rules enforced here, at build time:
 * - Prices never live in content. Articles reference `target_price_id` and
 *   method `code`s only. Amounts are resolved at render time by
 *   `src/lib/blog/pricing.ts` straight from the approved price list (not from
 *   the content-layer cache), so a re-priced item updates every article on
 *   the next build.
 * - A service link must match the canonical URL of its `service_id`.
 * - Citations must be HTTPS links to an allow-listed primary source.
 * - A medical review can only be claimed with a named reviewer and a date;
 *   structured data emits `reviewedBy` exclusively from that record.
 * - The cover image must come from the audited library in
 *   `src/assets/articles/` (see `src/lib/blog/images.ts`) and carry a
 *   Ukrainian alt text that names the city.
 */

const ARTICLE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Primary, patient-facing evidence sources accepted as citations. */
export const TRUSTED_SOURCE_HOSTS = [
  "www.nhs.uk",
  "www.aao.org",
  "eyewiki.aao.org",
  "eyewiki.org",
  "www.nei.nih.gov",
  "aapos.org",
  "www.cdc.gov",
  "www.fda.gov",
  "www.who.int",
] as const;

const trustedSourceHosts = new Set<string>(TRUSTED_SOURCE_HOSTS);

const knownPriceIds = new Set<number>(MEDICAL_PRICE_ITEMS.map((item) => item.id));

function isMedicalPriceId(value: number): value is MedicalPriceId {
  return knownPriceIds.has(value);
}

const text = z.string().trim().min(1);
const articleSlug = z
  .string()
  .regex(ARTICLE_SLUG_PATTERN, "Use lowercase Latin transliteration and hyphens.")
  // 80 chars keeps slugs within the analytics dimension limit (see lib/analytics).
  .max(80);

const medicalPriceId = z
  .number()
  .int()
  .refine(isMedicalPriceId, {
    message: "target_price_id must exist in src/data/medical-prices.ts.",
  });

const personSchema = z
  .object({
    name: text.max(80),
    role: text.max(120),
    url: z.string().url().startsWith("https://"),
  })
  .strict();

const medicalReviewSchema = z.discriminatedUnion("status", [
  z.object({ status: z.literal("pending") }).strict(),
  z
    .object({
      status: z.literal("approved"),
      reviewer: personSchema,
      reviewed_at: z.coerce.date(),
    })
    .strict(),
]);

const diagnosticMethodSchema = z
  .object({
    code: z.enum(DIAGNOSTIC_METHOD_CODES),
    name: text.max(120).optional(),
    description: text.min(20).max(320),
  })
  .strict();

const faqSchema = z
  .object({
    question: text.max(160),
    answer: text.min(40).max(700),
  })
  .strict();

const sourceSchema = z
  .object({
    title: text.max(140),
    url: z
      .string()
      .url()
      .refine(
        (value) => {
          const url = new URL(value);
          return url.protocol === "https:" && trustedSourceHosts.has(url.hostname);
        },
        { message: "Cite an HTTPS page from TRUSTED_SOURCE_HOSTS." },
      ),
  })
  .strict();

const conditionSchema = z
  .object({
    name: text.max(100),
    alternate_names: z.array(text.max(100)).max(6).default([]),
  })
  .strict();

function findDuplicates(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const value of values) {
    const key = value.toLocaleLowerCase("uk-UA");
    if (seen.has(key)) duplicates.add(value);
    seen.add(key);
  }
  return [...duplicates];
}

type ImageHelper = SchemaContext["image"];

function createImageSchema(image: ImageHelper) {
  return z
    .object({
      src: z
        .string()
        .refine(isArticleImagePath, {
          message:
            "Use a file from src/assets/articles/ listed in src/lib/blog/images.ts.",
        })
        .pipe(image()),
      alt: text
        .min(40)
        .max(180)
        .refine((value) => value.includes(REQUIRED_ALT_LOCATION), {
          message: `Alt text must mention «${REQUIRED_ALT_LOCATION}» and the clinic.`,
        }),
      /** Optional hints; when present they must equal the file's real size. */
      width: z.number().int().positive().optional(),
      height: z.number().int().positive().optional(),
    })
    .strict();
}

export function createArticleSchema(image: ImageHelper) {
  return z
    .object({
      id: z.number().int().positive(),
      slug: articleSlug,
      title: text.max(110),
      h1: text.max(120),
      seo_title: text.min(25).max(70),
      meta_description: text.min(90).max(170),
      /** Answer-first lede: resolves the search intent in 2–3 sentences. */
      summary: text.min(140).max(480),
      primary_query: text.max(100),
      secondary_queries: z.array(text.max(100)).min(2).max(12),
      category: z.enum(ARTICLE_SERVICE_IDS),
      service_id: z.enum(ARTICLE_SERVICE_IDS),
      service_label: text.max(80),
      service_url: z.string().startsWith("/"),
      target_price_id: medicalPriceId,
      author: personSchema,
      medical_review: medicalReviewSchema,
      published_at: z.coerce.date(),
      updated_at: z.coerce.date().optional(),
      condition: conditionSchema.optional(),
      symptoms: z.array(text.max(160)).min(3).max(10),
      red_flags: z.array(text.max(220)).min(2).max(8),
      diagnostic_methods: z.array(diagnosticMethodSchema).min(1).max(8),
      faq: z.array(faqSchema).min(2).max(8),
      sources: z.array(sourceSchema).min(2).max(8),
      image: createImageSchema(image),
      related_articles: z.array(articleSlug).max(6).default([]),
      draft: z.boolean().default(false),
    })
    .strict()
    .superRefine((article, context) => {
      const expectedServiceUrl = ARTICLE_SERVICES[article.service_id].serviceUrl;
      if (
        normalizeServicePath(article.service_url) !==
        normalizeServicePath(expectedServiceUrl)
      ) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["service_url"],
          message: `service_url for "${article.service_id}" must be ${expectedServiceUrl}.`,
        });
      }

      if (article.related_articles.includes(article.slug)) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["related_articles"],
          message: "An article cannot list itself as related.",
        });
      }

      const duplicateChecks = [
        ["related_articles", article.related_articles],
        ["secondary_queries", article.secondary_queries],
        ["faq", article.faq.map((item) => item.question)],
        ["sources", article.sources.map((source) => source.url)],
        ["diagnostic_methods", article.diagnostic_methods.map((method) => method.code)],
      ] as const;

      for (const [path, values] of duplicateChecks) {
        const duplicates = findDuplicates(values);
        if (duplicates.length > 0) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            path: [path],
            message: `Duplicate values: ${duplicates.join(", ")}.`,
          });
        }
      }

      if (
        article.updated_at !== undefined &&
        article.updated_at.getTime() < article.published_at.getTime()
      ) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["updated_at"],
          message: "updated_at cannot precede published_at.",
        });
      }
    });
}

export type ArticleSchema = ReturnType<typeof createArticleSchema>;
export type ArticleFrontmatter = z.input<ArticleSchema>;
export type ArticleData = z.output<ArticleSchema>;
