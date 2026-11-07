import { getCollection, type CollectionEntry } from "astro:content";
import { chiefPhysician } from "../clinic";
import {
  ARTICLE_SERVICES,
  articlePath,
  type ArticleServiceId,
} from "./taxonomy";

export * from "./taxonomy";

export type ArticleEntry = CollectionEntry<"articles">;

/**
 * Editorial gate for YMYL content.
 *
 * Articles are drafted from public clinical sources, but a patient-facing
 * medical text should be indexed only after the clinic's physician has read
 * it. Until an article's frontmatter records `medical_review.status:
 * approved` (with reviewer and date), its page is still built and linked for
 * review, but it carries `noindex, follow` and is left out of
 * `sitemap-blog.xml`.
 *
 * Set `indexArticlesPendingReview` to `true` only if the clinic explicitly
 * accepts publishing unreviewed drafts. It never adds `reviewedBy` to
 * structured data — that comes exclusively from an approved review record.
 */
export const BLOG_EDITORIAL_POLICY = {
  indexArticlesPendingReview: false,
} as const;

const WORDS_PER_MINUTE = 180;
const INTERNAL_BLOG_LINK_PATTERN = /\]\(\/blog\/([^)/#?\s]+)\/?(?:[#?][^)]*)?\)/g;

let articlesPromise: Promise<readonly ArticleEntry[]> | undefined;

function compareArticles(left: ArticleEntry, right: ArticleEntry): number {
  const byDate =
    right.data.published_at.getTime() - left.data.published_at.getTime();
  return byDate !== 0 ? byDate : left.data.id - right.data.id;
}

/**
 * Cross-entry integrity checks that a per-entry Zod schema cannot express.
 * Throwing here fails `astro build` with an actionable message instead of
 * shipping a broken internal link.
 */
function assertArticleGraph(articles: readonly ArticleEntry[]): void {
  const problems: string[] = [];
  const slugs = new Set(articles.map((article) => article.id));
  const numericIds = new Map<number, string>();

  for (const article of articles) {
    const { data } = article;

    if (article.id !== data.slug) {
      problems.push(
        `${article.id}: entry ID differs from frontmatter slug "${data.slug}".`,
      );
    }

    const previous = numericIds.get(data.id);
    if (previous !== undefined) {
      problems.push(`${article.id}: numeric id ${String(data.id)} is already used by ${previous}.`);
    }
    numericIds.set(data.id, article.id);

    const { image } = data;
    if (
      (image.width !== undefined && image.width !== image.src.width) ||
      (image.height !== undefined && image.height !== image.src.height)
    ) {
      problems.push(
        `${article.id}: image width/height hints (${String(image.width)}×${String(image.height)}) differ from the file (${String(image.src.width)}×${String(image.src.height)}).`,
      );
    }

    for (const related of data.related_articles) {
      if (!slugs.has(related)) {
        problems.push(`${article.id}: related article "${related}" does not exist.`);
      }
    }

    for (const match of (article.body ?? "").matchAll(INTERNAL_BLOG_LINK_PATTERN)) {
      const linkedSlug = match[1];
      if (linkedSlug !== undefined && !slugs.has(linkedSlug)) {
        problems.push(`${article.id}: body links to missing article "/blog/${linkedSlug}/".`);
      }
    }
  }

  if (problems.length > 0) {
    throw new Error(`Article graph validation failed:\n- ${problems.join("\n- ")}`);
  }
}

/** All non-draft articles, newest first, with the link graph validated. */
export function getArticles(): Promise<readonly ArticleEntry[]> {
  articlesPromise ??= getCollection(
    "articles",
    (entry) => !entry.data.draft,
  ).then((entries) => {
    const sorted = [...entries].sort(compareArticles);
    assertArticleGraph(sorted);
    return sorted;
  });

  return articlesPromise;
}

export function isMedicallyReviewed(article: ArticleEntry): boolean {
  return article.data.medical_review.status === "approved";
}

export function isArticleIndexable(article: ArticleEntry): boolean {
  return (
    BLOG_EDITORIAL_POLICY.indexArticlesPendingReview ||
    isMedicallyReviewed(article)
  );
}

export function getArticleUrl(article: ArticleEntry, site: URL | string): string {
  return new URL(articlePath(article.id), site).toString();
}

export function getArticleModifiedDate(article: ArticleEntry): Date {
  const { published_at, updated_at, medical_review } = article.data;
  const candidates = [published_at, updated_at];
  if (medical_review.status === "approved") {
    candidates.push(medical_review.reviewed_at);
  }

  return new Date(
    Math.max(
      ...candidates
        .filter((date): date is Date => date !== undefined)
        .map((date) => date.getTime()),
    ),
  );
}

/** Reading time of everything the page renders: body plus structured blocks. */
export function getReadingTimeMinutes(article: ArticleEntry): number {
  const { data } = article;
  const text = [
    article.body ?? "",
    data.summary,
    ...data.symptoms,
    ...data.red_flags,
    ...data.diagnostic_methods.map((method) => method.description),
    ...data.faq.flatMap((item) => [item.question, item.answer]),
  ].join(" ");
  const words = text
    .replace(/[#>*_`[\]()|-]/g, " ")
    .split(/\s+/u)
    .filter((word) => /\p{L}/u.test(word)).length;

  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

/**
 * Explicit `related_articles` first (editorial intent), then fill with
 * articles that bridge to the same service, then the same category.
 */
export function getRelatedArticles(
  article: ArticleEntry,
  articles: readonly ArticleEntry[],
  limit = 3,
): readonly ArticleEntry[] {
  const bySlug = new Map(articles.map((entry) => [entry.id, entry]));
  const picked: ArticleEntry[] = [];
  const pickedIds = new Set<string>([article.id]);

  const add = (candidate: ArticleEntry | undefined): void => {
    if (
      candidate === undefined ||
      pickedIds.has(candidate.id) ||
      picked.length >= limit
    ) {
      return;
    }
    picked.push(candidate);
    pickedIds.add(candidate.id);
  };

  for (const slug of article.data.related_articles) add(bySlug.get(slug));
  for (const entry of articles) {
    if (entry.data.service_id === article.data.service_id) add(entry);
  }
  for (const entry of articles) {
    if (entry.data.category === article.data.category) add(entry);
  }

  return picked;
}

export function getArticlesForService(
  serviceId: ArticleServiceId,
  articles: readonly ArticleEntry[],
): readonly ArticleEntry[] {
  return articles.filter(
    (article) =>
      article.data.service_id === serviceId || article.data.category === serviceId,
  );
}

export function getServiceDefinition(serviceId: ArticleServiceId) {
  return ARTICLE_SERVICES[serviceId];
}

const ukDateFormatter = new Intl.DateTimeFormat("uk-UA", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatArticleDate(date: Date): string {
  return ukDateFormatter.format(date);
}

/** ISO calendar date (YYYY-MM-DD) for `<time datetime>` and JSON-LD. */
export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export const CHIEF_PHYSICIAN_PERSON_ID = "https://med.uz.ua/#chief-physician";

export function personNodeId(person: { readonly name: string; readonly url: string }): string {
  return person.name === chiefPhysician.name
    ? CHIEF_PHYSICIAN_PERSON_ID
    : `${person.url.replace(/#.*$/, "")}#person`;
}

export function pluralizeMinutes(minutes: number): string {
  const mod10 = minutes % 10;
  const mod100 = minutes % 100;
  if (mod10 === 1 && mod100 !== 11) return `${String(minutes)} хвилина`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${String(minutes)} хвилини`;
  }
  return `${String(minutes)} хвилин`;
}
