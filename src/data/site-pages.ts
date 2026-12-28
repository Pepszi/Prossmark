// Collects every page of the site, with its title and index status, for the /dev overview pages.
import { getArticles } from "./articles";

export interface SitePage {
  title: string;
  /** Empty for unwritten articles, which have no page yet. */
  path: string;
  indexed: boolean;
}

const sources = import.meta.glob<string>("../pages/**/*.astro", { query: "?raw", import: "default", eager: true });

function readPage([file, source]: [string, string]): SitePage {
  const path = file.replace("../pages", "").replace(/(\/index)?\.astro$/, "") || "/";
  const [, layout, props = ""] = source.match(/<(Base|LegalPage)\b([^>]*)>/) ?? [];
  return {
    title: props.match(/\btitle="([^"]*)"/)?.[1] ?? path,
    path,
    indexed: layout === "LegalPage" ? /\sindexable\b/.test(props) : !/\snoindex\b/.test(props),
  };
}

export async function getSitePages(): Promise<SitePage[]> {
  const staticPages = Object.entries(sources)
    .filter(([file]) => !file.includes("["))
    .map(readPage);
  const articlePages = (await getArticles()).map(({ id, data }) => ({
    title: data.title,
    path: data.draft ? "" : `/tudastar/${id}`,
    indexed: !data.draft,
  }));
  return [...staticPages, ...articlePages].sort((a, b) => (a.path || "~").localeCompare(b.path || "~"));
}
