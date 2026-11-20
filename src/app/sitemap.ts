import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/cursos", "/procedimentos"].map((path) => ({
    url: `${siteConfig.url}${path}`,
  }));
}
