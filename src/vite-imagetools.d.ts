declare module "*?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture" {
  import type { Picture } from "vite-imagetools";

  const image: Picture;
  export default image;
}

declare module "*?w=96;160;240;320;480&withoutEnlargement&format=avif;webp&quality=82&as=picture" {
  import type { Picture } from "vite-imagetools";

  const image: Picture;
  export default image;
}

declare module "*?w=1200&format=jpg&quality=88" {
  const url: string;
  export default url;
}
