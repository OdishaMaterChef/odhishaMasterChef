import { siteUrl } from "@/lib/seo";

// Served at /sitemap.xml
export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/register`, lastModified, changeFrequency: "weekly", priority: 0.8 },
  ];
}
