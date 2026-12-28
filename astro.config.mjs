// Astro configuration: MDX for articles, an automatic sitemap and Tailwind CSS through its Vite plugin.
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";
import tailwindcss from "@tailwindcss/vite";
import externalLinks from "./src/plugins/external-links";
import headingIds from "./src/plugins/heading-ids";
import isIndexable from "./src/plugins/is-indexable";

export default defineConfig({
  site: "https://prossmark.hu",
  trailingSlash: "never",
  build: { format: "file" },
  markdown: { processor: satteri({ hastPlugins: [headingIds, externalLinks] }) },
  integrations: [mdx(), sitemap({ filter: isIndexable })],
  vite: { plugins: [tailwindcss()] },
});
