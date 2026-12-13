import type { Picture } from "vite-imagetools";

export function webPicture({ w, h, webp }: { w: number; h: number; webp: string }): Picture {
  const src = webp.split(", ").at(-1)!.split(" ")[0];
  return { img: { src, w, h }, sources: { webp } };
}
