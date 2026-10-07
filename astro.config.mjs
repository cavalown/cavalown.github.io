import { defineConfig, passthroughImageService } from "astro/config";
import sitemap from "@astrojs/sitemap";

function openExternalLinksInNewTab() {
  return (tree) => {
    function visit(node) {
      if (node.type === "element" && node.tagName === "a") {
        const href = node.properties?.href;
        if (typeof href === "string" && /^https?:\/\//.test(href)) {
          node.properties.target = "_blank";
          node.properties.rel = ["noopener", "noreferrer"];
        }
      }

      node.children?.forEach(visit);
    }

    visit(tree);
  };
}

export default defineConfig({
  site: "https://cavalown.com",
  output: "static",
  image: {
    service: passthroughImageService(),
  },
  integrations: [sitemap()],
  markdown: {
    rehypePlugins: [openExternalLinksInNewTab],
  },
});
