import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join, resolve } from "node:path";
import { serializePageData } from "../src/lib/pageData.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const temporary = resolve(root, ".build-ssr");
const { render, renderPage, featuredPackages } = await import(
  pathToFileURL(join(temporary, "entry-server.js"))
);
try {
  const catalogue = JSON.parse(
    await readFile(join(root, "public/catalogue.json"), "utf8"),
  );
  const year = Math.max(2027, new Date().getFullYear());
  const placeholder = '<div id="root"></div>';
  async function prerender(file, content, data) {
    const path = join(root, "dist", file);
    const template = await readFile(path, "utf8");
    if (!template.includes(placeholder))
      throw new Error(`Missing HTML root in ${file}`);
    const html = template.replace(
      placeholder,
      () =>
        `<div id="root">${content}</div>` +
        `<script id="page-data" type="application/json">${serializePageData(data)}</script>`,
    );
    await writeFile(path, html);
  }
  await prerender("index.html", render(catalogue, year), { catalogue, year });
  const pages = {
    "clinic-care": { year },
    login: {},
    home: {
      year,
      featured: featuredPackages(catalogue),
      packageCount: catalogue.packages.length,
      testCount: catalogue.tests.length,
    },
  };
  for (const [name, props] of Object.entries(pages))
    await prerender(`${name}/index.html`, renderPage(name, props), props);
  console.log(
    `Prerendered ${catalogue.packages.length} packages and ${catalogue.tests.length} tests into static HTML.`,
  );
} finally {
  // Only remove this build's temporary server bundle, inside the project.
  if (temporary !== join(root, ".build-ssr"))
    throw new Error("Unexpected temporary build path");
  await rm(temporary, { recursive: true, force: true });
}
