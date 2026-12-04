export const seo = (title: string, description: string) => ({
  meta: [
    { title: `${title} | CPL Packaging` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | CPL Packaging` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
