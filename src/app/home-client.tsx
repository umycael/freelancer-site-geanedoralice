"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import Image from "next/image";
import styles from "./home.module.css";

const links = [
  {
    id: "agendar-avaliacao",
    label: "Agendar sua Avaliação",
    sublabel: "Clique e agende sua avaliação ou horário pelo meu WhatsApp!",
    href: siteConfig.whatsappLinks.avaliacao,
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.38 5.06L2 22l4.94-1.38A9.93 9.93 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8.5 14.5s1.5 1.5 3 1.5 3-1 4-2-1-3-1-3-1-1.5-2-1.5-2 1-2.5 1.5-.5 2-.5 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "cursos",
    label: "Meus Cursos",
    sublabel: "Inicie sua jornada profissional na estética com meus cursos profissionais!",
    href: "/cursos",
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3L2 8l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "procedimentos",
    label: "Procedimentos e Atendimentos",
    sublabel: "Conheça meu trabalho e encontre o atendimento ideal para você.",
    href: "/procedimentos",
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2a7 7 0 100 14A7 7 0 0012 2z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 9v3l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M5 20h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "contato",
    label: "Meu Contato",
    sublabel: "Tire suas dúvidas sobre horários, atendimentos ou cursos pelo meu WhatsApp!",
    href: siteConfig.whatsappLinks.duvidas,
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.38 5.06L2 22l4.94-1.38A9.93 9.93 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8.5 14.5s1.5 1.5 3 1.5 3-1 4-2-1-3-1-3-1-1.5-2-1.5-2 1-2.5 1.5-.5 2-.5 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    sublabel: `@${siteConfig.instagramUsername}`,
    href: siteConfig.instagram,
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.4 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] as any },
  },
};

const logoVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] as any },
  },
};

export default function HomeClient() {
  return (
    <div className={styles.page}>
      {/* Decorativo de fundo */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgOrb1} />
        <div className={styles.bgOrb2} />
        <div className={styles.bgLine} />
      </div>

      <main className={styles.main}>
        {/* Logo (Imagem real no lugar de texto) */}
        <motion.div
          className={styles.logoWrapper}
          initial="hidden"
          animate="visible"
          variants={logoVariants}
        >
          <div className={styles.logoRing}>
            <div className={styles.logoInner}>
              <Image 
                src="/images/links/logo.jpg"
                alt="Retrato de Geane Doralice"
                width={120} 
                height={120} 
                className={styles.logoImg}
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* Nome e descrição */}
        <motion.div
          className={styles.identity}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1 className={styles.name} variants={itemVariants}>
            Geane Doralice
          </motion.h1>
          <motion.p className={styles.tagline} variants={itemVariants}>
            Instrutora de Cursos e Especialista em{" "}
            <strong>Epilação e Sobrancelhas</strong>
          </motion.p>
        </motion.div>

        {/* Links */}
        <motion.nav
          className={styles.nav}
          aria-label="Links principais"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {links.map((link) => (
            <motion.a
              key={link.id}
              id={link.id}
              href={link.href}
              className={styles.linkCard}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              variants={itemVariants}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              aria-label={`${link.label} — ${link.sublabel}`}
            >
              <span className={styles.linkIcon}>{link.icon}</span>
              <span className={styles.linkText}>
                <span className={styles.linkLabel}>{link.label}</span>
                <span className={styles.linkSublabel}>{link.sublabel}</span>
              </span>
              <span className={styles.linkArrow} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </motion.a>
          ))}
        </motion.nav>

        {/* Footer da home formatado em 3 blocos/linhas */}
        <motion.footer
          className={styles.footer}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <div className={styles.footerLine} aria-hidden="true" />
          
          <div className={styles.footerContent}>
            <p className={styles.footerCopyright}>© GEANE DORALICE</p>
            <p className={styles.footerRights}>Todos os direitos reservados.</p>
            <p className={styles.footerDev}>
              Desenvolvido por:{" "}
              <a
                href={siteConfig.nymbus}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerLink}
                aria-label="Nymbus Company — Desenvolvimento Web"
              >
                Nymbus Company
              </a>
            </p>
          </div>
        </motion.footer>
      </main>
    </div>
  );
}