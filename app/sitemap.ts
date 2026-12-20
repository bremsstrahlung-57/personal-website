import type { MetadataRoute } from "next";
import { projects, slugify } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/projects",
    "/writing",
    "/images",
    ...projects.map(({ title }) => `/projects/${slugify(title)}`),
  ];
  return paths.map((path) => ({ url: siteUrl + path }));
}
