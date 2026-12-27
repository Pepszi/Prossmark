// Astro configuration: MDX for articles and Tailwind CSS through its Vite plugin.
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  integrations: [mdx()],
  vite: { plugins: [tailwindcss()] },
});
