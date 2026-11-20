import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

const sharingImage = {
  url: `${siteConfig.url}/images/compartilhamento.jpg`,
  width: 1200,
  height: 630,
  alt: "Geane Doralice — Studio de Beleza e Cursos",
  type: "image/jpeg",
};

interface PageSEO {
  title: string;
  description: string;
}

export function createPageMetadata(seo: PageSEO, path = ""): Metadata {
  const url = `${siteConfig.url}${path}`;

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: siteConfig.name,
      locale: "pt_BR",
      type: "website",
      images: [sharingImage],
    },
    twitter: {
      card: "summary_large_image",
      images: [sharingImage],
      title: seo.title,
      description: seo.description,
    },
  };
}
