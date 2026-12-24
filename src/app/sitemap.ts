import type { MetadataRoute } from "next";

const routes = [
  "",
  "/about",
  "/agency",
  "/bdix-hosting",
  "/bdix-reseller",
  "/bdix-vps",
  "/blogs",
  "/contact",
  "/corporate-hosting",
  "/cpanel",
  "/domain-registration",
  "/dot-bd-documents",
  "/dot-bd-domain",
  "/offers",
  "/site-builder",
  "/student-hosting",
  "/woocommerce",
  "/wordpress-hosting",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hostorbis.com";
  const now = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
