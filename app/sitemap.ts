import type { MetadataRoute } from "next";
import { homeImages } from "./home/images";
import { pages, siteOrigin } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const images = Object.values(homeImages).map(({ src }) => new URL(src, siteOrigin).href);
  return Object.values(pages).map(({ url }) => ({
    url,
    images: url === pages.home.url ? images : undefined,
  }));
}
