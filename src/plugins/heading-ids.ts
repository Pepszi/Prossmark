// Gives Markdown headings accent-free ASCII ids, so anchors match the site's URL slugs.
import { defineHastPlugin } from "satteri";

export default function headingIds() {
  const used = new Map<string, number>();

  return defineHastPlugin({
    name: "ascii-heading-ids",
    element: {
      filter: ["h2", "h3", "h4", "h5", "h6"],
      visit(node, context) {
        if (node.properties?.id) return;
        const slug = context
          .textContent(node)
          .normalize("NFD")
          .replace(/\p{Diacritic}/gu, "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        const count = used.get(slug) ?? 0;
        used.set(slug, count + 1);
        context.setProperty(node, "id", count ? `${slug}-${count}` : slug);
      },
    },
  });
}
