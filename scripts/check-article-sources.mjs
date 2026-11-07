#!/usr/bin/env node
/**
 * Verifies that every source URL cited in src/content/articles resolves.
 *
 *   pnpm check:sources            # all articles
 *   pnpm check:sources -- --json  # machine-readable report
 *
 * Needs internet access. Exits with code 1 if any URL fails, so it can run in
 * CI before a deploy. Some publishers answer automated HEAD requests with 403
 * or 405; the script then retries with GET before reporting a failure.
 */
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const ROOT = new URL("../src/content/articles/", import.meta.url);
const CONCURRENCY = 6;
const TIMEOUT_MS = 15_000;
const USER_AGENT = "med-uz-ua-source-check/1.0 (+https://med.uz.ua)";

async function listMarkdown(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return listMarkdown(path);
      return entry.name.endsWith(".md") && !entry.name.startsWith("_") ? [path] : [];
    }),
  );
  return files.flat();
}

function extractSourceUrls(markdown) {
  const frontmatter = markdown.split(/^---$/m)[1] ?? "";
  const sourcesBlock = frontmatter.split(/^sources:\s*$/m)[1]?.split(/^\S/m)[0] ?? "";
  return [...sourcesBlock.matchAll(/url:\s*"?(https:\/\/[^"\s}]+)"?/g)].map((m) => m[1]);
}

async function probe(url) {
  for (const method of ["HEAD", "GET"]) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(url, {
        method,
        redirect: "follow",
        signal: controller.signal,
        headers: { "user-agent": USER_AGENT, accept: "text/html,*/*" },
      });
      if (response.ok) return { ok: true, status: response.status, finalUrl: response.url };
      if (method === "GET" || ![403, 405, 429].includes(response.status)) {
        return { ok: false, status: response.status, finalUrl: response.url };
      }
    } catch (error) {
      if (method === "GET") return { ok: false, status: 0, error: String(error?.cause ?? error) };
    } finally {
      clearTimeout(timer);
    }
  }
  return { ok: false, status: 0 };
}

const files = await listMarkdown(ROOT.pathname);
const citations = new Map();
for (const file of files) {
  const urls = extractSourceUrls(await readFile(file, "utf8"));
  for (const url of urls) {
    const users = citations.get(url) ?? [];
    users.push(relative(ROOT.pathname, file));
    citations.set(url, users);
  }
}

const queue = [...citations.keys()];
const results = [];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length > 0) {
      const url = queue.shift();
      results.push({ url, articles: citations.get(url), ...(await probe(url)) });
    }
  }),
);

const failures = results.filter((result) => !result.ok);
if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ checked: results.length, failures }, null, 2));
} else {
  for (const result of results.sort((a, b) => a.url.localeCompare(b.url))) {
    console.log(`${result.ok ? "OK " : "ERR"} ${String(result.status).padStart(3)} ${result.url}`);
  }
  console.log(`\n${results.length} unique sources in ${files.length} articles, ${failures.length} failed.`);
  for (const failure of failures) {
    console.log(`  ✗ ${failure.url}\n    cited by: ${failure.articles.join(", ")}`);
  }
}
process.exitCode = failures.length > 0 ? 1 : 0;
