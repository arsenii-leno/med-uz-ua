import type { APIRoute } from "astro";
import {
  BLOG_BASE_PATH,
  getArticleModifiedDate,
  getArticles,
  getArticleUrl,
  isArticleIndexable,
  toIsoDate,
} from "../lib/blog";

export const prerender = true;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Dedicated sitemap for the article hub, referenced from sitemap-index.xml
 * (see `customSitemaps` in astro.config.mjs). Unlike the generic sitemap it
 * carries real <lastmod> dates and lists only indexable articles, using the
 * same editorial gate as the pages' robots meta, so the two never disagree.
 */
export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL("https://med.uz.ua");
  const articles = (await getArticles()).filter(isArticleIndexable);
  const latest = articles
    .map((article) => getArticleModifiedDate(article).getTime())
    .reduce((max, time) => Math.max(max, time), 0);

  const urls = [
    {
      loc: new URL(BLOG_BASE_PATH, origin).toString(),
      lastmod: latest > 0 ? toIsoDate(new Date(latest)) : undefined,
    },
    ...articles.map((article) => ({
      loc: getArticleUrl(article, origin),
      lastmod: toIsoDate(getArticleModifiedDate(article)),
    })),
  ];

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      ({ loc, lastmod }) =>
        `  <url><loc>${escapeXml(loc)}</loc>${lastmod === undefined ? "" : `<lastmod>${lastmod}</lastmod>`}</url>`,
    ),
    "</urlset>",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
