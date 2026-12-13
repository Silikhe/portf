import type { Picture } from "vite-imagetools";
import electionCover from "@/assets/election/cover.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import funzaCover from "@/assets/funza/cover.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import origoldCover from "@/assets/origold/cover.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import mcarfix01 from "@/assets/mcarfix/01.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import mcarfix02 from "@/assets/mcarfix/02.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import mcarfix03 from "@/assets/mcarfix/03.png?w=640;1024;1400&withoutEnlargement&format=avif;webp&quality=82&as=picture";
import { covers, social } from "./covers.json";
import { webPicture } from "./web-picture";

export type Section = {
  heading: string;
  body?: string;
  bullets?: string[];
  image?: Picture;
  images?: Picture[];
  imageFit?: "cover" | "natural";
  imageAlt?: string;
  caption?: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  year: string;
  client: string;
  externalLinks?: { label: string; url: string }[];
  cover?: Picture;
  bg: string;
  toc?: string[];
  artwork: keyof typeof social;
  sections: Section[];
};

// Unified palette: shades of black for visual consistency.
const SHADE_1 = "from-[#0a0a0a] to-[#000000]";
const SHADE_2 = "from-[#141414] to-[#050505]";
const SHADE_3 = "from-[#1a1a1a] to-[#0a0a0a]";
const SHADE_4 = "from-[#0f0f10] to-[#000000]";

export const projects: Project[] = [
  {
    slug: "funza-ai",
    name: "Funza AI",
    tagline:
      "Designing an AI-Powered Learning Platform for the Next Generation of African Learners",
    description:
      "Designing a child-friendly AI learning platform with adaptive lessons, STEM exploration and games for African learners.",
    role: "Senior Product Designer",
    year: "2025",
    client: "Funza AI",
    artwork: "funza",
    cover: funzaCover,
    bg: SHADE_2,
    toc: [],
    sections: [
      {
        heading: "Overview",
      },
    ],
  },
  {
    slug: "election-management-system",
    name: "Election Management System",
    tagline:
      "An intuitive election management experience for voter registration, setup, and real-time results.",
    description:
      "An intuitive election management experience for voter registration, election setup, and real-time results tracking.",
    role: "Lead Product Designer",
    year: "2025",
    client: "Electora",
    externalLinks: [{ label: "Visit website", url: "https://app.uda.ke/" }],
    artwork: "election",
    cover: electionCover,
    bg: SHADE_2,
    toc: [],
    sections: [
      {
        heading: "Overview",
        body: "",
        imageAlt: "Election management system case study visual",
      },
      {
        heading: "Challenge",
        body: "Election teams were juggling multiple disconnected tools, which made coordination slower and created a lot of avoidable risk during high-stakes moments.",
      },
      {
        heading: "Approach",
        body: "I redesigned the experience around clear permissions, status visibility, and low-stress workflows for time-sensitive operations. The result was a calmer, more trustworthy process for all stakeholders.",
      },
      {
        heading: "Outcome",
        body: "The experience improved transparency across the election lifecycle and made it easier for teams to act quickly with greater confidence.",
      },
    ],
  },
  {
    slug: "base-point",
    name: "Base Point",
    tagline: "Coming soon",
    description:
      "Preview the product design for Base Point, a merchant platform bringing sales, customer management and business insights into one workspace.",
    role: "Product Designer",
    year: "2025",
    client: "Base Point",
    externalLinks: [{ label: "Visit website", url: "https://basepoint.co.ke/" }],
    artwork: "base",
    cover: webPicture(covers.base),
    bg: SHADE_3,
    toc: ["Overview"],
    sections: [
      {
        heading: "Overview",
        body: "Case study coming soon.",
        imageAlt: "Base Point case study preview",
      },
    ],
  },
  {
    slug: "fleet-management-dashboard",
    name: "Fleet Management Dashboard",
    tagline: "Operational clarity for vehicle fleets at scale.",
    description:
      "A fleet management platform focused on vehicle monitoring, operational oversight, and performance tracking.",
    role: "UX Designer",
    year: "2024",
    client: "Mobility",
    externalLinks: [{ label: "Visit website", url: "https://imsza-poscl.fairpay.co.za/" }],
    artwork: "fleet",
    cover: webPicture(covers.fleet),
    bg: SHADE_3,
    toc: ["Overview"],
    sections: [
      {
        heading: "Overview",
        imageAlt: "Fleet management dashboard interface",
      },
    ],
  },
  {
    slug: "dafrics-cargo-flow",
    name: "Dafrics Cargo Flow",
    tagline: "Sharper logistics and cargo operations for drivers and teams.",
    description:
      "Explore how Dafrics Cargo Flow connects drivers and logistics teams through mobile cargo tracking and operations workflows.",
    role: "Product Designer",
    year: "2024",
    client: "Dafrics",
    externalLinks: [
      {
        label: "View prototype",
        url: "https://www.figma.com/proto/NZ0p16jrMkyKliG2baSsJF/Dafric-Case-study---Portfolio?node-id=1-3376&node-type=canvas&t=MHXBkLDBvK3wiyJc-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A3384",
      },
    ],
    artwork: "cargo",
    cover: webPicture(covers.cargo),
    bg: SHADE_4,
    toc: ["Overview"],
    sections: [
      {
        heading: "Overview",
        imageAlt: "Cargo flow interface",
      },
    ],
  },
  {
    slug: "kiqapu-io",
    name: "Kiqapu.io",
    tagline: "End-to-end product design for a group contribution platform.",
    description:
      "End-to-end product design for a platform that helps groups manage social contributions.",
    role: "UX Designer",
    year: "2023",
    client: "Kiqapu",
    externalLinks: [{ label: "Visit website", url: "https://www.contribute.kiqapu.io" }],
    artwork: "kiqapu",
    cover: webPicture(covers.kiqapu),
    bg: SHADE_2,
    toc: ["Overview", "Challenge", "Approach", "Outcome"],
    sections: [
      {
        heading: "Overview",
        body: "The platform needed to make group fundraising and contribution tracking feel transparent, motivating, and easy to trust.",
        image: webPicture(covers.kiqapu),
        imageAlt: "Kiqapu.io interface preview",
      },
      {
        heading: "Challenge",
        body: "Users were hesitant to contribute because they could not easily see how progress and accountability were being handled.",
      },
      {
        heading: "Approach",
        body: "I focused on trust-building signals, clear contribution states, and feedback loops that kept users informed throughout the journey.",
      },
      {
        heading: "Outcome",
        body: "The redesign helped create a more confident experience that encouraged repeat engagement and stronger contribution habits.",
      },
    ],
  },
  {
    slug: "clorox-mobile-app-revamp",
    name: "Clorox Mobile App Revamp",
    tagline: "A more efficient mobile workflow for merchandisers and field teams.",
    description:
      "Redesigned the mobile app used by merchandisers to streamline workflows and task management.",
    role: "Product Designer",
    year: "2023",
    client: "Clorox",
    artwork: "chlorox",
    cover: webPicture(covers.chlorox),
    bg: SHADE_1,
    toc: ["Overview", "Challenge", "Approach", "Outcome"],
    sections: [
      {
        heading: "Overview",
        body: "The app needed to support fast-moving field teams with clear task management, scheduling, and reporting.",
        image: webPicture(covers.chlorox),
        imageAlt: "Clorox app interface preview",
      },
      {
        heading: "Challenge",
        body: "Merchandisers were spending too much time navigating manual workflows and unclear information architecture.",
      },
      {
        heading: "Approach",
        body: "I reduced steps, clarified priorities, and folded key actions into a more direct mobile experience.",
      },
      {
        heading: "Outcome",
        body: "The updated workflow improved usability and made day-to-day execution much smoother for field teams.",
      },
    ],
  },
  {
    slug: "comply-dq",
    name: "ComplyDQ",
    tagline: "A clearer experience for compliance and data quality workflows.",
    description:
      "Explore the UX and interface design of ComplyDQ, a platform for managing compliance and data quality workflows.",
    role: "Product Designer",
    year: "2025",
    client: "ComplyDQ",
    externalLinks: [
      {
        label: "View prototype",
        url: "https://www.figma.com/proto/Lw5PzwclNX2ZJhZOz5pZwS/CompyDQ---Portfolio?t=cWbZWsqVTDQbFoii-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&node-id=1-620",
      },
      { label: "Visit website", url: "https://www.complydq.com/" },
    ],
    artwork: "comply",
    cover: webPicture(covers.comply),
    bg: SHADE_2,
    toc: [],
    sections: [
      {
        heading: "Overview",
        imageAlt: "ComplyDQ case study",
      },
    ],
  },
  {
    slug: "mcarfix-design-system",
    name: "Mcarfix Design System",
    tagline: "Design foundation for a multi-product ecosystem.",
    description:
      "A design system for SkyTOP Technologies LTD to create consistency across mCarFix, DemosCAD, and the wider product portfolio.",
    role: "UX Designer",
    year: "2024",
    client: "SkyTOP Technologies LTD",
    externalLinks: [{ label: "Visit website", url: "https://www.mcarfix.com/" }],
    artwork: "mcarfix",
    cover: webPicture(covers.mcarfix),
    bg: SHADE_3,
    toc: ["Overview", "Challenge", "Approach", "Outcome"],
    sections: [
      {
        heading: "Overview",
        body: "From Feb to Apr 2024, I worked part-time and remotely with SkyTOP Technologies LTD to help establish a shared design foundation across multiple digital products, including mCarFix, DemosCAD, and other internal experiences. The focus was product consistency, stronger collaboration, and a reusable system that could scale as the portfolio grew.",
        image: mcarfix01,
        imageFit: "natural",
        imageAlt: "mCarFix design-system foundations and styles",
      },
      {
        heading: "Challenge",
        body: "SkyTOP was building across multiple products with different interfaces and interaction patterns. As the portfolio expanded, teams were making design decisions independently, which created inconsistent UI patterns, repeated design work, and growing friction during implementation. The challenge was not only visual consistency, but creating a shared foundation that designers and engineers could rely on across products.",
      },
      {
        heading: "Approach",
        body: "I led the UX effort to audit each product, identify recurring UI patterns, and compare experiences across typography, spacing, color, navigation, forms, and states. I reviewed existing interfaces, spoke with product and engineering teams, and mapped which patterns were truly shared versus product-specific. From that, I established the core foundations and translated them into reusable components, usage guidance, and clearer handoff standards for implementation.",
        image: mcarfix02,
        imageFit: "natural",
        imageAlt: "mCarFix component states and interaction patterns",
      },
      {
        heading: "Outcome",
        body: "The result was a scalable design foundation that reduced duplicated design work, improved consistency across products, and made design-to-engineering handoff smoother. The system created a clearer language for the portfolio while still allowing each product to maintain its own identity within a common framework.",
        image: mcarfix03,
        imageFit: "natural",
        imageAlt: "mCarFix component library and design-system examples",
      },
    ],
  },
  {
    slug: "nakuru-land-information-management-system",
    name: "Nakuru Land Information Management System",
    tagline: "Improving access and efficiency for land records workflows.",
    description:
      "A look at the UX of Nakuru County’s land information management system, connecting land records and service workflows.",
    role: "UX Designer",
    year: "2022",
    client: "Nakuru County",
    externalLinks: [
      {
        label: "Visit website",
        url: "https://www.nakuru.go.ke/nakuru-to-develop-a-land-information-management-sytem-lims/",
      },
    ],
    artwork: "lims",
    cover: webPicture(covers.lims),
    bg: SHADE_4,
    sections: [],
  },
  {
    slug: "ori-gold-ecommerce-experience",
    name: "ORI Gold Ecommerce Experience",
    tagline: "A modern, premium digital experience for a sustainability-driven brand.",
    description:
      "An ecommerce experience for ORI Gold focused on sustainable sourcing, product discovery and purchase confidence.",
    role: "Product Designer",
    year: "2022",
    client: "ORI Gold",
    artwork: "origold",
    cover: origoldCover,
    bg: SHADE_2,
    toc: ["Overview", "Challenge", "Approach", "Outcome"],
    sections: [
      {
        heading: "Overview",
        body: "The ecommerce experience needed to feel premium, trustworthy, and clear while supporting product discovery and purchase confidence.",
        imageAlt: "ORI Gold ecommerce preview",
      },
      {
        heading: "Challenge",
        body: "The brand needed a digital experience that matched its premium positioning without overwhelming users with too much complexity.",
      },
      {
        heading: "Approach",
        body: "I designed a refined browsing and purchasing flow that balanced storytelling, product clarity, and visual elegance.",
      },
      {
        heading: "Outcome",
        body: "The experience better reflected the brand and made it easier for customers to trust and explore the product offering.",
      },
    ],
  },
];

export const getSocialImage = (project: Project) => social[project.artwork];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
