
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://yoldaselektrik.com";

  const pages = [
    "",
    "/hakkimizda",
    "/hizmetlerimiz",
    "/projelerimiz",
    "/hibe-danismanligi",
    "/iletisim",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.8,
  }));
}
