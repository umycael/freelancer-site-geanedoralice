import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata(siteConfig.seoProcedimentos, "/procedimentos");

export default function ProcedimentosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
