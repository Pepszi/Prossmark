// Sitemap filter: keeps a page only if its built HTML doesn't carry a robots noindex tag.
import { readFileSync } from "node:fs";

export default function isIndexable(url: string): boolean {
  const path = decodeURIComponent(new URL(url).pathname).replace(/\/$/, "") || "/index";
  const html = readFileSync(`dist${path}.html`, "utf8");
  return !/<meta name="robots" content="noindex/.test(html);
}
