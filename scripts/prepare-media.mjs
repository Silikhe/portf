// Run offline when artwork changes. Check in the generated files so deployment
// and visitors never have to rasterize a 32,000px Figma canvas.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { render } from "./render-artwork.mjs";

const destination = "public/assets/portfolio";
await mkdir(destination, { recursive: true });
const manifest = { covers: {}, studies: {}, social: {} };

async function store(name, data, extension) {
  const hash = createHash("sha256").update(data).digest("hex").slice(0, 12);
  const file = name + "-" + hash + "." + extension;
  await writeFile(destination + "/" + file, data);
  return "/assets/portfolio/" + file;
}

// Prefer a quiet horizontal line near each screenful to avoid bisecting text.
function cut(data, width, start, height) {
  if (height - start <= width * 1.5) return height;
  let best = Infinity,
    end = start + width;
  for (let y = start + width * 0.75; y <= start + width * 1.25; y += 6) {
    let score = Math.abs(y - start - width);
    for (let i = y * width * 4; i < (y + 1) * width * 4 - 4; i += 16) {
      score += Math.abs(data[i] - data[i + 4]) + Math.abs(data[i] - data[i - width * 4]);
    }
    if (score < best) {
      best = score;
      end = y;
    }
  }
  return end;
}

async function variants(name, input, widths) {
  const candidates = [];
  for (const width of widths) {
    const result = await input
      .clone()
      .resize(width)
      .webp({ quality: 88, smartSubsample: true })
      .toBuffer();
    candidates.push((await store(name + "-" + width, result, "webp")) + " " + width + "w");
  }
  return candidates.join(", ");
}

for (const name of [
  "base",
  "cargo",
  "chlorox",
  "comply",
  "fleet",
  "kiqapu",
  "lims",
  "mcarfix",
  "funza",
  "origold",
  "election",
]) {
  const png = ["funza", "origold", "election"].includes(name);
  const { data, info } = await render(
    "src/assets/" + name + "/cover." + (png ? "png" : "svg"),
    1440,
  );
  const input = sharp(data, { raw: info });
  if (!png) {
    manifest.covers[name] = {
      w: info.width,
      h: info.height,
      webp: await variants(name + "-cover", input, [400, 640, 960, 1440]),
    };
  }
  const jpeg = await input
    .clone()
    .resize(1200, 630, { fit: "contain", background: "#05070b" })
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();
  manifest.social[name] = await store(name + "-social", jpeg, "jpg");
}

for (const name of [
  "comply",
  "base",
  "origold",
  "kiqapu",
  "fleet",
  "lims",
  "cargo",
  "chlorox",
  "election",
]) {
  const pages = (manifest.studies[name] = []);
  const files =
    name === "kiqapu"
      ? Array.from({ length: 9 }, (_, i) => (i === 6 ? "7.png" : i + 1 + ".svg"))
      : [name === "election" ? "election-casestudy.svg" : name + ".svg"];
  for (const file of files) {
    const {
      data,
      info: { width, height },
    } = await render("src/assets/" + name + "/" + file, 2160);
    let top = 0;
    while (top < height) {
      const end = cut(data, width, top, height);
      const raw = { width, height: end - top, channels: 4 };
      const input = sharp(data.subarray(top * width * 4, end * width * 4), { raw });
      const webp = await variants(
        name + "-" + (pages.length + 1),
        input,
        [480, 720, 1080, 1440, 2160],
      );
      const color = await input.clone().resize(1, 1).removeAlpha().raw().toBuffer();
      pages.push({ w: width, h: raw.height, webp, color: "#" + color.toString("hex") });
      top = end;
    }
  }
  console.log(name, pages.length);
}
const { studies, ...covers } = manifest;
await writeFile("src/lib/covers.json", JSON.stringify(covers, null, 2) + "\n");
await writeFile("src/lib/studies.json", JSON.stringify(studies, null, 2) + "\n");
