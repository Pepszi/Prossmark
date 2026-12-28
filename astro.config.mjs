// Astro configuration: MDX for articles, an automatic sitemap and Tailwind CSS through its Vite plugin.
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";
import tailwindcss from "@tailwindcss/vite";
import headingIds from "./src/plugins/heading-ids";
import isIndexable from "./src/plugins/is-indexable";

export default defineConfig({
  site: "https://prossmark.hu",
  markdown: { processor: satteri({ hastPlugins: [headingIds] }) },
  integrations: [mdx(), sitemap({ filter: isIndexable })],
  vite: { plugins: [tailwindcss()] },
});
