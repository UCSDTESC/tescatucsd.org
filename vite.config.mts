import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

// Route paths mapped to the lazy page chunk name in src/App.tsx.
const ROUTE_CHUNKS: Record<string, string> = {
  "/": "Home",
  "/index.html": "Home",
  "/about-us": "Board",
  "/events": "Events",
  "/council-members": "Organizations",
  "/accomplishments": "Organizations",
  "/funding": "Funding",
};

/**
 * Injects a tiny inline script into the built index.html that adds <link rel="modulepreload"> for the
 * current route's lazy page chunk (and its direct JS imports) before index.js finishes executing.
 * Pages stay lazy-loaded per route, while removing the extra round-trip waterfall on initial load.
 */
function routeModulePreload(): Plugin {
  return {
    name: "route-module-preload",
    enforce: "post",
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const chunksByName = new Map<string, string[]>();
      const files = Object.values(ctx.bundle);
      const entryFile = files.find((f) => f.type === "chunk" && f.isEntry)?.fileName;

      for (const item of files) {
        if (item.type !== "chunk") continue;
        if (!Object.values(ROUTE_CHUNKS).includes(item.name)) continue;
        const deps = [item.fileName, ...item.imports.filter((imp) => imp !== entryFile)];
        chunksByName.set(item.name, deps.map((f) => `/${f}`));
      }

      const map: Record<string, string[]> = {};
      for (const [route, name] of Object.entries(ROUTE_CHUNKS)) {
        const deps = chunksByName.get(name);
        if (deps) map[route] = deps;
      }
      if (Object.keys(map).length === 0) return html;

      const script = `<script>(function(){var m=${JSON.stringify(map)},p=location.pathname.replace(/\\/+$/,"")||"/",d=m[p];if(!d)return;for(var i=0;i<d.length;i++){var l=document.createElement("link");l.rel="modulepreload";l.href=d[i];document.head.appendChild(l);}})();</script>`;
      return html.replace("</head>", `    ${script}\n  </head>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), routeModulePreload()],
  base: "/", // Ensures proper routing for relative paths
  build: {
    rollupOptions: {
      output: {
        // Merge tiny <4 KB shared micro-chunks (e.g. TextLink, RichText) to avoid extra HTTP requests.
        experimentalMinChunkSize: 4000,
      },
    },
  },
});
