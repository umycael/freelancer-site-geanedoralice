/**
 * Configuração central do site — Geane Doralice
 * Contatos e mensagens compartilhados por todos os botões do site.
 */

const domain = "studiogeanedoralice.site";

const whatsappNumber = "558193286590";
const instagramUsername = "geanedoralicestudio";

function createWhatsAppLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const siteConfig = {
  // Identidade
  name: "Geane Doralice",
  domain,
  url: `https://${domain}`,
  taglineProcedimentos: "Instrutora de Cursos e Especialista em Epilação e Sobrancelhas",
  taglineCursos: "Mentora Profissional de Cursos.",

  // Contatos — altere o número e o perfil acima para atualizar todos os botões.
  whatsappNumber,
  whatsapp: `https://wa.me/${whatsappNumber}`,
  whatsappLinks: {
    avaliacao: createWhatsAppLink("Olá, desejo agendar uma avaliação ou marcar um horário!"),
    duvidas: createWhatsAppLink("Olá, desejo tirar dúvidas!"),
    geral: createWhatsAppLink("Olá, vim pelo seu site!"),
    cursos: createWhatsAppLink("Olá, vim pelo seu site de cursos!"),
    agendamento: createWhatsAppLink("Olá, desejo agendar meu horário!"),
    cursoEpilacao: createWhatsAppLink("Olá, tenho interesse no curso de epilação!"),
    cursoSobrancelhas: createWhatsAppLink("Olá, tenho interesse no curso de design de sobrancelhas + spa labial!"),
    cursoPes: createWhatsAppLink("Olá, tenho interesse no curso de tratamento podal e spa lucrativo!"),
  },
  instagramUsername,
  instagram: `https://www.instagram.com/${instagramUsername}/`,
  // A localização será adicionada quando o endereço oficial for confirmado.
  nymbus: "https://www.instagram.com/nymbus.company/",

  // Imagens
  logo: "/logo-geane.png",

  // SEO — página principal
  seoHome: {
    title: "Geane Doralice | Epilação, sobrancelhas e cursos em São Caitano–PE",
    description:
      "Conheça os procedimentos e cursos de Geane Doralice em São Caitano–PE: epilação, design de sobrancelhas e cuidados com os pés. Fale pelo WhatsApp.",
  },

  // SEO — procedimentos
  seoProcedimentos: {
    title: "Epilação e Sobrancelhas em São Caitano–PE | Geane Doralice",
    description:
      "Epilação com cera, design de sobrancelhas, brow lamination e plástica dos pés em São Caitano–PE. Agende seu atendimento com Geane Doralice.",
  },

  // SEO — cursos
  seoCursos: {
    title: "Cursos de Beleza em São Caitano–PE | Geane Doralice",
    description:
      "Cursos de epilação, design de sobrancelhas e spa e plástica dos pés em São Caitano–PE, com Geane Doralice. Conheça as formações e fale pelo WhatsApp.",
  },
};
