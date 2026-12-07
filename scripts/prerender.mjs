import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join, resolve } from "node:path";
import { serializePageData } from "../src/lib/pageData.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const temporary = resolve(root, ".build-ssr");
const { render } = await import(
  pathToFileURL(join(temporary, "entry-server.js"))
);
try {
  const catalogue = JSON.parse(
    await readFile(join(root, "public/catalogue.json"), "utf8"),
  );
  const year = new Date().getFullYear();
  const template = await readFile(join(root, "dist/index.html"), "utf8");
  const placeholder = '<div id="root"></div>';
  if (!template.includes(placeholder)) throw new Error("Missing HTML root");
  const html = template.replace(
    placeholder,
    () =>
      `<div id="root">${render(catalogue, year)}</div>` +
      `<script id="page-data" type="application/json">${serializePageData({ catalogue, year })}</script>`,
  );
  await writeFile(join(root, "dist/index.html"), html);
  console.log(
    `Prerendered ${catalogue.packages.length} packages and ${catalogue.tests.length} tests into static HTML.`,
  );
} finally {
  // Only remove this build's temporary server bundle, inside the project.
  if (temporary !== join(root, ".build-ssr"))
    throw new Error("Unexpected temporary build path");
  await rm(temporary, { recursive: true, force: true });
}
