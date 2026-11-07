import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://med.uz.ua",
  output: "static",
  build: {
    inlineStylesheets: "always",
  },
  adapter: cloudflare({
    imageService: "compile",
  }),
  integrations: [
    sitemap({
      // Articles are listed in the dedicated, editorially gated
      // /sitemap-blog.xml (src/pages/sitemap-blog.xml.ts) with real lastmod
      // dates; keep them out of the generic sitemap to avoid listing
      // noindex drafts.
      filter: (page) => !new URL(page).pathname.startsWith("/blog/"),
      customSitemaps: ["https://med.uz.ua/sitemap-blog.xml"],
      i18n: {
        defaultLocale: "uk",
        locales: {
          uk: "uk",
          sk: "sk",
          en: "en",
          hu: "hu",
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: "uk",
    locales: ["uk", "sk", "en", "hu"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
