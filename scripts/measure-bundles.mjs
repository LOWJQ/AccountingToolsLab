import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

// Measure the production route entry points, excluding on-demand chunks.
const buildDirectory = join(process.cwd(), ".next");
const manifestPath = join(buildDirectory, "app-build-manifest.json");
if (!existsSync(manifestPath)) {
  console.error("Run npm run build before measuring production bundles.");
  process.exit(1);
}
const { pages } = JSON.parse(readFileSync(manifestPath, "utf8"));
const sizes = new Map();
function size(file) {
  if (!sizes.has(file)) {
    const content = readFileSync(join(buildDirectory, file));
    sizes.set(file, { bytes: content.length, gzipBytes: gzipSync(content, { level: 9 }).length });
  }
  return sizes.get(file);
}

const routes = Object.entries(pages)
  .filter(([key]) => key.endsWith("/page"))
  .map(([key, files]) => {
    const route = key.slice(0, -5) || "/";
    const assets = [...new Set([...pages["/layout"], ...files])];
    const scripts = assets.filter(file => file.endsWith(".js"));
    const styles = assets.filter(file => file.endsWith(".css"));
    const htmlPath = join(buildDirectory, "server", "app", route === "/" ? "index.html" : `${route.slice(1)}.html`);
    const html = existsSync(htmlPath) ? readFileSync(htmlPath) : null;
    return {
      route,
      scriptCount: scripts.length,
      jsBytes: scripts.reduce((sum, file) => sum + size(file).bytes, 0),
      jsGzipBytes: scripts.reduce((sum, file) => sum + size(file).gzipBytes, 0),
      cssGzipBytes: styles.reduce((sum, file) => sum + size(file).gzipBytes, 0),
      htmlGzipBytes: html ? gzipSync(html, { level: 9 }).length : null
    };
  })
  .sort((a, b) => a.route.localeCompare(b.route));

if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ routes }, null, 2));
} else {
  console.table(routes.map(({ route, scriptCount, jsGzipBytes, cssGzipBytes, htmlGzipBytes }) => ({
    route,
    scripts: scriptCount,
    "JS gzip (KiB)": (jsGzipBytes / 1024).toFixed(2),
    "CSS gzip (KiB)": (cssGzipBytes / 1024).toFixed(2),
    "HTML gzip (KiB)": htmlGzipBytes === null ? "dynamic" : (htmlGzipBytes / 1024).toFixed(2)
  })));
}
