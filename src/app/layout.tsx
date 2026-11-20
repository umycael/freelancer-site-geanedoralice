import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { businessStructuredData } from "@/lib/structured-data";
import "./globals.css";

export const metadata: Metadata = {
  title: siteConfig.seoHome.title,
  description: siteConfig.seoHome.description,
  metadataBase: new URL(siteConfig.url),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
