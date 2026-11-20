import { siteConfig } from "@/lib/site-config";

// Cadastro básico com os dados confirmados. O endereço completo permitirá
// detalhar o estabelecimento como LocalBusiness em uma próxima etapa.
export const businessStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#negocio`,
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.seoHome.description,
  telephone: `+${siteConfig.whatsappNumber}`,
  sameAs: [siteConfig.instagram],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+${siteConfig.whatsappNumber}`,
    contactType: "atendimento",
    url: siteConfig.whatsapp,
    availableLanguage: "pt-BR",
  },
  areaServed: {
    "@type": "City",
    name: "São Caitano",
    containedInPlace: {
      "@type": "State",
      name: "Pernambuco",
    },
  },
};
