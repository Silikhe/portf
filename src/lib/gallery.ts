import funza01 from "@/assets/funza/01.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza02 from "@/assets/funza/02.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza03 from "@/assets/funza/03.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza04 from "@/assets/funza/04.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza05 from "@/assets/funza/05.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza06 from "@/assets/funza/06.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza07 from "@/assets/funza/07.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza08 from "@/assets/funza/08.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza09 from "@/assets/funza/09.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza10 from "@/assets/funza/10.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza11 from "@/assets/funza/11.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza12 from "@/assets/funza/12.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza13 from "@/assets/funza/13.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza14 from "@/assets/funza/14.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza15 from "@/assets/funza/15.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza16 from "@/assets/funza/16.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza17 from "@/assets/funza/17.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza18 from "@/assets/funza/18.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza19 from "@/assets/funza/19.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza20 from "@/assets/funza/20.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza21 from "@/assets/funza/21.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza22 from "@/assets/funza/22.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funza23 from "@/assets/funza/23.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import studies from "./studies.json";
import { webPicture } from "./web-picture";
import type { Project } from "./projects";
import type { Picture } from "vite-imagetools";

type Panel = { image: Picture; color?: string };
const funza = [
  funza01,
  funza02,
  funza03,
  funza04,
  funza05,
  funza06,
  funza07,
  funza08,
  funza09,
  funza10,
  funza11,
  funza12,
  funza13,
  funza14,
  funza15,
  funza16,
  funza17,
  funza18,
  funza19,
  funza20,
  funza21,
  funza22,
  funza23,
];

export function galleryFor(key: Project["artwork"]): Panel[] | undefined {
  if (key === "mcarfix") return;
  if (key === "funza") return funza.map((image) => ({ image }));
  return studies[key].map((panel) => ({ image: webPicture(panel), color: panel.color }));
}
