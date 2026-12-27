// Content collections: articles are Markdown/MDX files in src/content/articles.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/articles" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        publishDate: z.coerce.date(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        draft: z.boolean().default(false),
      })
      .refine((data) => !data.cover || data.coverAlt, {
        message: "coverAlt is required when a cover is set",
        path: ["coverAlt"],
      }),
});

export const collections = { articles };
