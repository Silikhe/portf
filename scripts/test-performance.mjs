// Check the actual Vercel output, not source strings or dev-server timings.
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import sharp from "sharp";
import server from "../.vercel/output/functions/__server.func/index.mjs";

const root = ".vercel/output/static";
const host = "https://audit.example.org";
const request = (path) =>
  server.fetch(new Request(host + path, { headers: { accept: "text/html" } }), {});
async function get(path) {
  const response = await request(path);
  assert.equal(response.status, 200, path);
  return response.text();
}
const attr = (html, name) => html.match(new RegExp("\\b" + name + '="([^"]*)"', "i"))?.[1];
const kib = (bytes) => Math.round(bytes / 1024);
const checked = new Set();
const profiles = [
  { name: "mobile", width: 390, dpr: 2 },
  { name: "desktop", width: 1440, dpr: 1 },
];
const sitemap = await get("/sitemap.xml");
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
const origin = locations[0].origin;
assert.ok((await get("/robots.txt")).includes("Sitemap: " + origin + "/sitemap.xml"));
const work = await get("/work");
const slugs = [...new Set([...work.matchAll(/href="(\/work\/[^"]+)"/g)].map((m) => m[1]))];
assert.ok(slugs.length >= 11);
assert.deepEqual(
  locations.map((url) => url.href).sort(),
  ["/", "/work", "/about", ...slugs].map((p) => origin + p).sort(),
);
assert.equal((await request("/work/invalid-project-test")).status, 404);

const report = [];
const titles = new Set();
for (const { pathname: path, href } of locations) {
  const response = await request(path);
  assert.equal(response.status, 200, path);
  assert.ok(response.headers.get("cache-control")?.includes("s-maxage=3600"), path);
  const html = await response.text();
  const head = html.split("</head>")[0];
  const title = head.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), path);
  titles.add(title);
  assert.equal(head.match(/rel="canonical"/g)?.length, 1, path);
  assert.ok(head.includes('rel="canonical" href="' + href + '"'), path);
  const meta = (key) =>
    head.match(new RegExp('(?:property|name)="' + key + '" content="([^"]+)"'))?.[1];
  assert.equal(meta("og:url"), href);
  assert.ok(meta("description")?.length >= 50, path);
  const share = new URL(meta("og:image"));
  assert.equal(share.origin, origin);
  assert.ok(statSync(root + share.pathname).size > 0);
  const schema = JSON.parse(head.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(schema.url, href);
  const js = [...head.matchAll(/rel="modulepreload" href="([^"]+\.js)"/g)].map((m) => m[1]);
  const jsBytes = js.reduce((sum, url) => sum + gzipSync(readFileSync(root + url)).length, 0);
  assert.ok(jsBytes > 0 && jsBytes < 150 * 1024, "Initial JS budget " + path);
  const pics = [...html.matchAll(/<picture\b[^>]*>(.*?)<\/picture>/gs)].map((m) => m[1]);
  const project = path.startsWith("/work/");
  if (project) assert.ok(pics.length, path);
  const sets = [];
  const descriptions = new Set();
  for (const [i, pic] of pics.entries()) {
    const img = pic.match(/<img\b[^>]+>/)[0];
    assert.ok(
      attr(img, "src") && attr(img, "alt") && attr(img, "width") && attr(img, "height"),
      path,
    );
    if (project) {
      assert.ok(!descriptions.has(attr(img, "alt")), "Repeated alt text on " + path);
      descriptions.add(attr(img, "alt"));
      assert.equal(attr(img, "loading"), i ? "lazy" : "eager");
      if (!i) assert.equal(attr(img, "fetchpriority"), "high");
    }
    const variants = [...pic.matchAll(/srcset="([^"]+)"/gi)].map((m) =>
      m[1].split(", ").map((pair) => {
        const [url, width] = pair.split(" ");
        return { url, width: parseInt(width), bytes: statSync(root + url).size };
      }),
    );
    assert.ok(variants.length && variants[0].length >= 2, path);
    for (const asset of variants.flat()) {
      if (checked.has(asset.url)) continue;
      const info = await sharp(root + asset.url).metadata();
      assert.equal(info.width, asset.width, asset.url);
      assert.ok(
        Math.abs(
          info.height - (info.width * Number(attr(img, "height"))) / Number(attr(img, "width")),
        ) < 2,
        asset.url,
      );
      checked.add(asset.url);
    }
    sets.push(variants[0]);
  }
  if (!project) continue;
  const row = { path, images: sets.length, jsKiB: kib(jsBytes) };
  for (const { name, width, dpr } of profiles) {
    const sizes = sets.map((set, i) => {
      const slot = path.includes("mcarfix")
        ? i
          ? width === 390
            ? 286
            : 624
          : width - (width === 390 ? 48 : 128)
        : width;
      return (set.find((asset) => asset.width >= slot * dpr) ?? set.at(-1)).bytes;
    });
    assert.ok(sizes[0] < 300 * 1024, "First image exceeds 300 KiB for " + path);
    const total = sizes.reduce((a, b) => a + b, 0);
    assert.ok(total < 5 * 1024 * 1024, "Full gallery exceeds 5 MiB for " + path);
    row[name + "FirstKiB"] = kib(sizes[0]);
    row[name + "AllKiB"] = kib(total);
  }
  report.push(row);
}
const config = JSON.parse(readFileSync(".vercel/output/config.json", "utf8"));
assert.ok(
  config.routes.some(
    (r) => r.src === "/assets/(.*)" && r.headers["cache-control"].includes("immutable"),
  ),
);
console.table(report);
console.log(
  "Checked",
  titles.size,
  "pages and",
  checked.size,
  "responsive image files. Sizes model AVIF-capable clients, not measured browser timings.",
);
