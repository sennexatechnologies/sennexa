import { business } from "./business.ts";

export const categories = [
  { id: "website-development", label: "Website Development" },
  { id: "website-redesign", label: "Website Redesign" },
  { id: "branding-identity", label: "Branding & Identity" },
  { id: "corporate-documents", label: "Corporate Documents" },
  { id: "business-materials", label: "Business Materials" },
  { id: "graphic-design", label: "Graphic Design" },
  { id: "digital-solutions", label: "Digital Solutions" },
  { id: "concept-experimental", label: "Concept & Experimental Work" },
] as const;

export type Category = (typeof categories)[number]["id"];

export type ImageMedia = {
  type: "image" | "website-screenshot";
  src: string;
  alt: string;
  width: number;
  height: number;
  smaller?: { src: string; width: number };
  caption?: string;
  view?: "desktop" | "mobile" | "before" | "detail";
  comparisonGroup?: "before" | "after";
};

export type VideoMedia = {
  type: "video" | "website-recording";
  src: string;
  title: string;
  poster?: string;
  captions?: string;
};

export type Media =
  | ImageMedia
  | VideoMedia
  | { type: "pdf"; src: string; title: string }
  | { type: "external-website"; url: string; title: string };

export type Deliverable = {
  id: string;
  title: string;
  type:
    | "website"
    | "transformation"
    | "corporate-document"
    | "stationery"
    | "identity"
    | "graphic"
    | "product"
    | "service";
  description: string;
  thumbnail?: ImageMedia;
  mediaAssets: readonly Media[];
  externalUrl?: string;
  displayOrder: number;
  identity?: { colours?: readonly { name: string; value: string }[]; typography?: string };
};

export type Project = {
  id: string;
  slug: string;
  projectNumber: string;
  title: string;
  client: string;
  industry: string;
  classification: "client" | "concept";
  description: string;
  primaryCategory: Category;
  categories: readonly Category[];
  deliverables: readonly Deliverable[];
  coverImage: ImageMedia;
  gallery?: readonly ImageMedia[];
  media?: readonly Media[];
  video?: VideoMedia;
  liveUrl?: string;
  featured: boolean;
  publicationStatus: "published" | "draft" | "unpublished";
  presentation?: "layered" | "editorial";
  caseStudy: {
    overview: string;
    challenge?: string;
    approach?: string;
  };
  relatedProjects: readonly string[];
};

const okumuDesktop = {
  type: "website-screenshot",
  src: "golaw-live.webp",
  alt: "G.A. Okumu & Co. Advocates homepage with practice-area links and Lady Justice imagery",
  width: 1280,
  height: 889,
  smaller: { src: "golaw-live-small.webp", width: 640 },
  view: "desktop",
} as const;

const receipt = {
  type: "image",
  src: "golaw-receipt.webp",
  alt: "Blank G.A. Okumu & Co. Advocates receipt in navy and gold with payment and signature fields",
  width: 884,
  height: 1250,
  smaller: { src: "golaw-receipt-small.webp", width: 320 },
} as const;

const baduzDesktop = {
  type: "website-screenshot",
  src: "baduz-desktop.webp",
  alt: "Redesigned Baduz homepage with a blue industrial hero and navigation for products and services",
  width: 1440,
  height: 907,
  smaller: { src: "baduz-desktop-small.webp", width: 720 },
  view: "desktop",
} as const;
const baduzBefore = {
  type: "website-screenshot",
  src: "baduz/website/before/old-homepage.png",
  alt: "Original Baduz industrial website homepage before the redesign, with a blue navigation bar and industrial machinery hero image",
  width: 1353,
  height: 644,
  view: "before",
} as const;
const baduzOldProfileCover = {
  type: "image",
  src: "baduz/company-profile/before/old-cover-01.jpg",
  alt: "Cover of the original 2017 Baduz Ltd company profile",
  width: 910,
  height: 1286,
  caption: "2017 ORIGINAL COMPANY PROFILE",
  comparisonGroup: "before",
} as const;
const baduzNewProfileCover = {
  type: "image",
  src: "baduz/company-profile/after/new-cover-01.jpg",
  alt: "Cover of the redesigned Baduz Ltd company profile, Edition 2026",
  width: 910,
  height: 1287,
  caption: "2026 REDESIGNED COMPANY PROFILE",
  comparisonGroup: "after",
} as const;
const baduzNewProfileDivisions = {
  type: "image",
  src: "baduz/company-profile/after/new-page-06.jpg",
  alt: "Page six of the 2026 Baduz company profile introducing its four business divisions",
  width: 745,
  height: 1053,
  caption: "2026 PROFILE — FOUR DIVISIONS",
  comparisonGroup: "after",
} as const;
const baduzNewProfileIndustrialSupplies = {
  type: "image",
  src: "baduz/company-profile/after/new-page-07.jpg",
  alt: "Page seven of the 2026 Baduz company profile introducing flow control, actuators and sealing",
  width: 745,
  height: 1053,
  caption: "2026 PROFILE — INDUSTRIAL SUPPLIES",
  comparisonGroup: "after",
} as const;
const baduzUrl = "https://www.baduz.co.ke/";

export const projects: readonly Project[] = [
  {
    id: "ga-okumu",
    slug: "ga-okumu",
    projectNumber: "001",
    title: "G.A. Okumu & Co. Advocates",
    client: "G.A. Okumu & Co. Advocates",
    industry: "Legal & Professional Services",
    classification: "client",
    description:
      "A professional digital presence for a law firm, paired with a branded receipt for everyday client transactions.",
    primaryCategory: "website-development",
    categories: ["website-development", "business-materials"],
    coverImage: okumuDesktop,
    liveUrl: business.project,
    featured: true,
    publicationStatus: "published",
    presentation: "layered",
    deliverables: [
      {
        id: "website",
        title: "Website development",
        type: "website",
        description:
          "The public-facing website introduces the firm, explains its legal practice areas and makes it easy for prospective clients to get in touch.",
        thumbnail: okumuDesktop,
        mediaAssets: [
          okumuDesktop,
          {
            type: "website-screenshot",
            src: "golaw-mobile.webp",
            alt: "G.A. Okumu & Co. Advocates homepage on a mobile screen",
            width: 390,
            height: 844,
            view: "mobile",
          },
        ],
        externalUrl: business.project,
        displayOrder: 1,
      },
      {
        id: "presentation",
        title: "Digital presentation",
        type: "service",
        description: "A public introduction to the firm and its legal practice areas.",
        mediaAssets: [],
        displayOrder: 2,
      },
      {
        id: "business-email",
        title: "Business email setup",
        type: "service",
        description: "Business email setup for the firm.",
        mediaAssets: [],
        displayOrder: 3,
      },
      {
        id: "branded-receipt",
        title: "Branded receipt",
        type: "stationery",
        description:
          "The print-ready receipt carries the firm’s identity into everyday transactions, with fields for payment details, reference numbers and signatures.",
        thumbnail: receipt,
        mediaAssets: [receipt],
        displayOrder: 4,
      },
    ],
    caseStudy: {
      overview:
        "Sennexa developed the firm’s website and digital presentation, set up business email and designed a branded receipt.",
      challenge:
        "The firm needed an accessible way to introduce its practice online, alongside a receipt that staff could use for everyday payments.",
      approach:
        "The website gives practice areas and contact details clear entry points. The receipt applies the firm’s navy-and-gold identity to a form with dedicated space for payment and sign-off.",
    },
    relatedProjects: ["baduz"],
  },
  {
    id: "baduz",
    slug: "baduz-industrial-solutions",
    projectNumber: "002",
    title: "An industrial business. A more connected digital presence.",
    client: "Baduz Ltd.",
    industry: "Industrial Supplies & Engineering",
    classification: "client",
    description:
      "A website redesign for Baduz’s industrial business, accompanied by a corporate company profile.",
    primaryCategory: "website-redesign",
    categories: ["website-redesign", "corporate-documents", "digital-solutions"],
    coverImage: baduzDesktop,
    liveUrl: baduzUrl,
    featured: true,
    publicationStatus: "published",
    presentation: "editorial",
    deliverables: [
      {
        id: "website-redesign",
        title: "Website redesign",
        type: "transformation",
        description:
          "The redesigned website presents Baduz’s industrial supplies, engineering, construction and fabrication across distinct product and service areas.",
        thumbnail: baduzDesktop,
        mediaAssets: [
          baduzBefore,
          baduzDesktop,
          {
            type: "website-screenshot",
            src: "baduz-mobile.webp",
            alt: "Redesigned Baduz homepage on a mobile screen",
            width: 390,
            height: 844,
            view: "mobile",
          },
        ],
        externalUrl: baduzUrl,
        displayOrder: 1,
      },
      {
        id: "industrial-website",
        title: "Industrial business website",
        type: "service",
        description: "A live site with dedicated routes for products, services and enquiries.",
        mediaAssets: [],
        displayOrder: 2,
      },
      {
        id: "company-profile",
        title: "Corporate company profile",
        type: "corporate-document",
        description:
          "The original 2017 company profile and the redesigned 2026 edition are presented together, showing the evolution of Baduz’s corporate publication. Selected pages from the new profile provide a closer look at its structure and industrial divisions.",
        mediaAssets: [
          baduzOldProfileCover,
          baduzNewProfileCover,
          baduzNewProfileDivisions,
          baduzNewProfileIndustrialSupplies,
          {
            type: "pdf",
            src: "baduz/company-profile/before/old-profile.pdf",
            title: "Open original 2017 company profile",
          },
        ],
        displayOrder: 3,
      },
    ],
    caseStudy: {
      overview:
        "The project paired the redesign of Baduz’s public website with a corporate company profile for its industrial business.",
      approach:
        "The redesigned site separates industrial products from engineering, construction and fabrication services, giving each offering its own place in the site navigation. The accompanying 2026 company profile carries the same four-division structure into a standalone corporate publication.",
    },
    relatedProjects: ["ga-okumu"],
  },
];

export const publishedProjects = projects.filter(
  (project) => project.publicationStatus === "published",
);
export const projectPath = (project: Project) => `/work/${project.slug}`;
export const categoryLabel = (id: Category) =>
  categories.find((category) => category.id === id)?.label;
export const classificationLabel = (project: Project) =>
  project.classification === "client" ? "Client Project" : "Concept Project";

export const projectPages = publishedProjects.map((project) => ({
  path: projectPath(project),
  title: `${project.client} — ${categoryLabel(project.primaryCategory)} | ${business.name}`,
  description: project.description,
}));

export function selectedCategories(params: URLSearchParams): Category[] {
  const values = params.getAll("category");
  return categories.filter(({ id }) => values.includes(id)).map(({ id }) => id);
}

export function filterProjects(collection: readonly Project[], selected: readonly Category[]) {
  return collection.filter(
    (project) =>
      project.publicationStatus === "published" &&
      (selected.length === 0 || selected.some((category) => project.categories.includes(category))),
  );
}
