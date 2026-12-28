// Content collections: articles are Markdown/MDX files in src/content/articles.
import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/articles" }),
  schema: ({ image }) =>
    z
      .object({
        /** Short title for cards, link lists and the browser tab. */
        title: z.string(),
        /** Short teaser shown on the knowledge base card. */
        description: z.string(),
        /** Browser tab title and meta description; default to title and description. */
        seoTitle: z.string().max(48).optional(),
        metaDescription: z.string().max(155).optional(),
        /** Longer page heading with a bold lead; the title is used when missing. */
        heading: z.object({ lead: z.string(), rest: z.string() }).optional(),
        /** Position in the list; articles without one come first, newest on top. */
        order: z.number().default(0),
        publishDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        /** The "Röviden" box above the text. */
        summary: z.string().optional(),
        /** Table of contents with short labels; built from the h2 headings when missing. */
        toc: z.array(z.object({ label: z.string(), heading: z.string() })).optional(),
        faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
        related: z.array(reference("articles")).optional(),
        /** 1200x630 preview for shared links, from public/knowledge-base; the site default is used when missing. */
        shareImage: z.string().startsWith("/").optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        /** Not written yet: listed on the knowledge base, but it gets no page. */
        draft: z.boolean().default(false),
      })
      .refine((data) => !data.cover || data.coverAlt, {
        message: "coverAlt is required when a cover is set",
        path: ["coverAlt"],
      }),
});

export const collections = { articles };
