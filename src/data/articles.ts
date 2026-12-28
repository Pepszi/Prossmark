// Loads the articles in display order and builds their public links.
import { getCollection, type CollectionEntry } from "astro:content";

export async function getArticles() {
  const articles = await getCollection("articles");
  return articles.sort(
    (a, b) => a.data.order - b.data.order || b.data.publishDate.getTime() - a.data.publishDate.getTime(),
  );
}

/** Unwritten articles have no page yet, so their links point nowhere. */
export const articleHref = ({ id, data }: CollectionEntry<"articles">) => (data.draft ? "#" : `/tudastar/${id}`);
