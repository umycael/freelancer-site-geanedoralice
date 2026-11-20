import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import HomeClient from "./home-client";

export const metadata = createPageMetadata(siteConfig.seoHome);

export default function HomePage() {
  return <HomeClient />;
}
