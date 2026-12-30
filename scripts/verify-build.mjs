import assert from "node:assert/strict";
import { readFile, access, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const directory = fileURLToPath(new URL("../dist/", import.meta.url));
const html = await readFile(join(directory, "index.html"), "utf8");
const visibleHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
assert.match(visibleHtml, /Diagnostic care,/);
assert.match(visibleHtml, /TESTING MADE SMARTER\. COMFORT MADE PERSONAL\./);
assert.doesNotMatch(visibleHtml, /A little clarity\./);
for (const heading of [
  "Choose Your Preferred Time",
  "Comfort at Your Doorstep",
  "Reports at Your Fingertips",
]) {
  assert.equal(visibleHtml.split(heading).length - 1, 1);
}
assert.match(visibleHtml, /href="https:\/\/ehr\.themedstrings\.com\/med-string-home-samples"/);
assert.match(visibleHtml, /Medstrings Essential Wellness Care/);
assert.equal((visibleHtml.match(/class="package-card /g) ?? []).length, 6);
assert.doesNotMatch(visibleHtml, /Loading packages/);
assert.match(visibleHtml, /id="memberships"/);
for (const plan of ["LIVE", "LIFE", "GRADE", "ELITE"]) {
  assert.match(visibleHtml, new RegExp(`id="membership-${plan}"`));
  assert.match(visibleHtml.replace(/<!--.*?-->/g, ""), new RegExp(`Enquire about ${plan}`));
}
assert.doesNotMatch(html, /\s(?:style|on\w+)=/i);
assert.doesNotMatch(html, /fonts\.googleapis|fonts\.gstatic|\/src\/main/);
const bootstrap = html.match(
  /<script id="page-data" type="application\/json">([\s\S]*?)<\/script>/,
);
assert.ok(
  bootstrap,
  "The client must receive the same catalogue as the HTML renderer",
);
const { catalogue } = JSON.parse(bootstrap[1]);
assert.match(visibleHtml, new RegExp(`${catalogue.packages.length} wellness packages to explore`));
assert.doesNotMatch(visibleHtml, /href="[^"]*\.pdf(?:[?#][^"]*)?"/i);
assert.deepEqual(
  (await readdir(join(directory, "assets"))).filter((name) => /\.pdf$/i.test(name)),
  [],
  "PDF downloads must not be included in the published assets",
);
assert.deepEqual(
  catalogue,
  JSON.parse(await readFile(join(directory, "catalogue.json"), "utf8")),
);
const assets = [
  ...html.matchAll(/(?:src|href)="(\/(?:assets|fonts)\/[^"?#]+)"/g),
].map((match) => match[1]);
for (const asset of assets) await access(join(directory, asset.slice(1)));
assert.ok(assets.some((asset) => /index-[\w-]+\.js$/.test(asset)));
for (const [page, expected] of [
  ["clinic-care", /Request a consultation/],
  ["login", /This is a demo/],
  ["home", /All your care,/],
]) {
  const content = await readFile(join(directory, page, "index.html"), "utf8");
  assert.match(content, expected);
  assert.match(content, /id="page-data"/);
  assert.doesNotMatch(content, /\s(?:style|on\w+)=/i);
  for (const [, asset] of content.matchAll(
    /(?:src|href)="(\/(?:assets|fonts)\/[^"?#]+)"/g,
  ))
    await access(join(directory, asset.slice(1)));
}
console.log(
  "Verified prerendered content, bootstrap parity, CSP-compatible markup and local asset paths.",
);
