import { categories } from "@/lib/content";

export type NavLink = { label: string; to: string; params?: Record<string, string> };
export type NavGroup = { label: string; to: string; items: NavLink[] };

export const navGroups: NavGroup[] = [
  {
    label: "About",
    to: "/about",
    items: [
      { label: "Overview", to: "/about" },
      { label: "Our History", to: "/about/history" },
      { label: "Corporate Profile", to: "/about/corporate-profile" },
      { label: "Business Units", to: "/about/business-units" },
      { label: "Infrastructure", to: "/infrastructure" },
    ],
  },
  {
    label: "Products",
    to: "/products",
    items: categories.map((c) => ({ label: c.name, to: "/products/$slug", params: { slug: c.slug } })),
  },
  {
    label: "Quality",
    to: "/quality-assurance",
    items: [
      { label: "Quality Assurance", to: "/quality-assurance" },
      { label: "Achievements", to: "/achievements" },
    ],
  },
  {
    label: "Sustainability",
    to: "/sustainability",
    items: [
      { label: "Overview", to: "/sustainability" },
      { label: "Social Responsibility", to: "/sustainability/social-responsibility" },
      { label: "Environmental Responsibility", to: "/sustainability/environmental-responsibility" },
    ],
  },
  {
    label: "Media",
    to: "/media",
    items: [
      { label: "Media Overview", to: "/media" },
      { label: "News", to: "/news" },
      { label: "Blog", to: "/blog" },
      { label: "Photo Gallery", to: "/gallery/photos" },
      { label: "Video Gallery", to: "/gallery/videos" },
    ],
  },
];
