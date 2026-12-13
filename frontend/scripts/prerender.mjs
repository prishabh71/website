import { buildSync } from "esbuild";
import { createRequire } from "node:module";
import { resolve } from "node:path";

// Render the same component tree that the browser hydrates. Keep this bundle
// out of the publish directory and load React only after setting NODE_ENV.
process.env.NODE_ENV = "production";
const require = createRequire(import.meta.url);
const bundle = resolve("node_modules/.cache/golden-decor.cjs");
buildSync({
  entryPoints: ["src/App.js"],
  bundle: true,
  platform: "node",
  packages: "external",
  alias: { "@": resolve("src") },
  resolveExtensions: [".jsx", ".mjs", ".js", ".json"],
  loader: { ".js": "jsx", ".css": "empty" },
  jsx: "automatic",
  outfile: bundle,
});
const { createElement } = require("react");
const { renderToString } = require("react-dom/server");
const App = require(bundle).default;

export function renderPage(pathname) {
  const markup = renderToString(createElement(App, { pathname }));
  // React 19 emits resource hints before the rendered app.
  const preloads = markup.match(/<link rel="preload"[^>]*>/g) ?? [];
  return { preloads: preloads.join(""), body: markup.replace(/<link rel="preload"[^>]*>/g, "") };
}
