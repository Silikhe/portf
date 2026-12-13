import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getSocialImage, projects, type Project } from "./projects";
import portrait from "@/assets/profile.png?w=1200&format=jpg&quality=88";

const currentOrigin = createIsomorphicFn()
  .server(() => new URL(getRequest().url).origin)
  .client(() => window.location.origin);

const pages = {
  "/": {
    title: "Silas Silikhe — Product Designer in Nairobi, Kenya",
    description:
      "Explore Silas Silikhe’s UX and product design work across education, digital services, logistics and enterprise software in Kenya and beyond.",
  },
  "/work": {
    title: "Product Design Case Studies — Silas Silikhe",
    description:
      "Browse mobile apps, dashboards and design systems by Silas Silikhe, from Funza AI and election management to fleet operations and compliance.",
  },
  "/about": {
    title: "About Silas Silikhe — Senior Product Designer in Kenya",
    description:
      "Meet Nairobi-based designer Silas Silikhe. Learn about his research, prototyping and collaboration with engineering teams, and get in touch.",
  },
};

export function pageHead(page: keyof typeof pages | Project) {
  const origin = import.meta.env.VITE_PUBLIC_ORIGIN || currentOrigin();
  const project = typeof page === "object" ? page : undefined;
  const path = typeof page === "string" ? page : "/work/" + page.slug;
  const url = new URL(path, origin).href;
  const { title, description } =
    typeof page === "string"
      ? pages[page]
      : {
          title: page.name + " — UX Case Study by Silas Silikhe",
          description: page.description,
        };
  const person = {
    "@type": "Person",
    "@id": origin + "/#designer",
    name: "Silas Silikhe",
    url: origin + "/",
    jobTitle: "Senior Product Designer",
    image: new URL(portrait, origin).href,
    sameAs: ["https://medium.com/@silikhesilas"],
  };
  const cover = project ?? (page === "/work" ? projects[0] : undefined);
  const image = cover ? new URL(getSocialImage(cover), origin).href : person.image;
  const imageAlt = cover ? cover.name + " — product design preview" : "Portrait of Silas Silikhe";
  const entity = project
    ? {
        "@type": "CreativeWork",
        name: project.name,
        creator: person,
        genre: "Product design case study",
      }
    : page === "/work"
      ? {
          "@type": "CollectionPage",
          name: title,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((item, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: item.name,
              url: origin + "/work/" + item.slug,
            })),
          },
        }
      : {
          "@type": page === "/about" ? "ProfilePage" : "WebSite",
          name: title,
          mainEntity: person,
        };
  return {
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: project ? "article" : "website" },
      { property: "og:site_name", content: "Silas Silikhe" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: imageAlt },
      {
        "script:ld+json": { "@context": "https://schema.org", ...entity, description, url, image },
      },
    ],
  };
}
