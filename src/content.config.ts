import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { createArticleSchema } from "./schemas/article";
import { productSchema } from "./schemas/product";

const requiredEditorialText = z.string().trim().min(1);

const services = defineCollection({
  loader: glob({
    base: "./src/content/services",
    pattern: "**/*.json",
  }),
  schema: z
    .object({
      title: requiredEditorialText,
      description: requiredEditorialText,
      category: z.enum(["adult", "pediatric", "optical"]),
      heroTagline: requiredEditorialText,
      keyBenefits: z.array(requiredEditorialText).min(1),
      status: z.enum(["active", "draft"]),
      metaTitle: requiredEditorialText,
      metaDescription: requiredEditorialText,
    })
    .strict(),
});

const products = defineCollection({
  loader: glob({
    base: "./src/content/products",
    pattern: "**/*.json",
  }),
  schema: productSchema,
});

/**
 * Patient-education articles. The glob loader uses the frontmatter `slug` as
 * the entry ID, so `/blog/<slug>/` URLs are stable even if files are renamed
 * or moved between category folders. Authoring rules:
 * src/content/articles/_AUTHORING.md.
 */
const articles = defineCollection({
  loader: glob({
    base: "./src/content/articles",
    // Files starting with "_" (the authoring guide, parked drafts) are skipped.
    pattern: "**/[^_]*.md",
  }),
  schema: ({ image }) => createArticleSchema(image),
});

export const collections = { services, products, articles };
