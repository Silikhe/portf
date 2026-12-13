// Conservative bounds for Figma's absolute paths. Keep unfamiliar geometry.
function bounds(tag) {
  if (tag.includes("transform=")) return;
  if (/^<(circle|ellipse) /.test(tag)) {
    const y = Number(tag.match(/ cy="([^"]+)"/)?.[1]);
    const radius = Number(tag.match(/ ry?="([^"]+)"/)?.[1]);
    return [y - radius, y + radius];
  }
  if (tag.startsWith("<rect")) {
    const y = Number(tag.match(/ y="([^"]+)"/)?.[1] ?? 0);
    return [y, y + Number(tag.match(/ height="([^"]+)"/)?.[1])];
  }
  const path = tag.match(/ d="([^"]+)"/)?.[1];
  if (!path || /[^MLCHVZ0-9.,\s-]/.test(path)) return;
  let min = Infinity,
    max = -Infinity;
  for (const [, cmd, values] of path.matchAll(/([MLCVH])([^MLCHVZ]*)/g)) {
    if (cmd === "H") continue;
    const coords = values.match(/-?[\d.]+/g) || [];
    for (let j = cmd === "V" ? 0 : 1; j < coords.length; j += cmd === "V" ? 1 : 2) {
      const y = Number(coords[j]);
      min = Math.min(min, y);
      max = Math.max(max, y);
    }
  }
  if (min <= max) return [min, max];
}

// Avoid parsing millions of invisible path points for every strip.
export function artworkBand(svg) {
  if (/<g [^>]*transform=/.test(svg)) return () => svg;
  const [body, defs] = svg.split("<defs>");
  if (!defs) return () => svg;
  const pieces = body.split(/(<(?:path|rect|circle|ellipse) [^>]+>)/);
  const spans = pieces.map((part, i) => (i % 2 ? bounds(part) : null));
  const patterns = [...defs.matchAll(/<pattern id="([^"]+)"[^>]*>\s*<use xlink:href="#([^"]+)"/g)];
  const filters = [
    ...defs.matchAll(
      /<filter id="([^"]+)" x="[^"]+" y="([^"]+)" width="[^"]+" height="([^"]+)" filterUnits="userSpaceOnUse"/g,
    ),
  ];
  return (top, bottom) => {
    const outside = (y, end) => end < top - 200 || y > bottom + 200;
    const off = new Set(filters.filter(([, , y, h]) => outside(+y, +y + +h)).map((m) => m[1]));
    let visible = pieces
      .filter((_, i) => !spans[i] || !outside(...spans[i]))
      .join("")
      .replace(/ filter="url\(#([^)]*)\)"/g, (tag, id) => (off.has(id) ? "" : tag));
    // Empty masked groups can still allocate full-size offscreen buffers.
    for (let i = 0; i < 10; i++) {
      const next = visible.replace(/<g(?: [^>]*)?>\s*<\/g>/g, "");
      if (next === visible) break;
      visible = next;
    }
    const needed = new Set(
      patterns.filter(([, id]) => visible.includes("#" + id + ")")).map((m) => m[2]),
    );
    const images = new Set(patterns.map((m) => m[2]));
    return (
      visible +
      "<defs>" +
      defs.replace(/<image id="([^"]+)"[^>]*\/>/g, (tag, id) =>
        images.has(id) && !needed.has(id) ? "" : tag,
      )
    );
  };
}
