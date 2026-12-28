// Opens links in articles that point to other websites in a new tab.
import { defineHastPlugin } from "satteri";

export default defineHastPlugin({
  name: "external-links",
  element: {
    filter: ["a"],
    visit(node, context) {
      const href = String(node.properties?.href ?? "");
      if (!/^https?:\/\/(?!(www\.)?prossmark\.hu)/.test(href)) return;
      context.setProperty(node, "target", "_blank");
      context.setProperty(node, "rel", "noopener");
    },
  },
});
