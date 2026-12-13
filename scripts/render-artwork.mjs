import { artworkBand } from "./band.mjs";
import sharp from "sharp";
import { readFile } from "node:fs/promises";

// Figma exports use WebP inside SVG patterns. librsvg can silently omit them.
// Decode the embedded photos to lossless PNG before rasterizing the artwork.
export async function render(file, width) {
  if (!file.endsWith(".svg"))
    return sharp(file)
      .resize({ width, withoutEnlargement: true })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
  let svg = await readFile(file, "utf8");
  const [, w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number);
  const images = svg.split(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/);
  for (let i = 1; i < images.length; i += 2) {
    const png = await sharp(Buffer.from(images[i], "base64"))
      .png({ compressionLevel: 1 })
      .toBuffer();
    images[i] = "data:image/png;base64," + png.toString("base64");
  }
  svg = images.join("");
  const height = Math.round((width * h) / w);
  // Cairo's canvas limit is 32767px. Overlap the bands for shadows and filters.
  const slice = height > 20000 ? artworkBand(svg) : () => svg;
  const bands = [];
  const limit = height > 20000 ? 4000 : 20000;
  for (let y = 0; y < height; y += limit) {
    const rows = Math.min(height - y, limit);
    const start = Math.max(0, y - 200),
      end = Math.min(height, y + rows + 200);
    const root = `<svg width="${width}" height="${end - start}" viewBox="0 ${(start * w) / width} ${w} ${((end - start) * w) / width}"`;
    const input = Buffer.from(
      slice((start * w) / width, (end * w) / width).replace(
        /<svg width="[^"]*" height="[^"]*" viewBox="[^"]*"/,
        root,
      ),
    );
    const band = await sharp(input, { unlimited: true })
      .extract({ left: 0, top: y - start, width, height: rows })
      .ensureAlpha()
      .raw()
      .toBuffer();
    bands.push(band);
  }
  return { data: Buffer.concat(bands), info: { width, height, channels: 4 } };
}
