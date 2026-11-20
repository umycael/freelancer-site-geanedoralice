"use client";

import Link from "next/link";
import styles from "./footer.module.css";
import { siteConfig } from "@/lib/site-config";

interface FooterProps {
  variant?: "procedimentos" | "cursos";
}

export default function Footer({ variant = "procedimentos" }: FooterProps) {
  const isCursos = variant === "cursos";

  const handleBackToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        {/* Coluna Brand */}
        <div className={styles.brand}>
          <span className={styles.brandName}>{siteConfig.name}</span>
          <p className={styles.brandTagline}>
            {isCursos
              ? siteConfig.taglineCursos
              : "Cuidar de você é parte do meu propósito!"}
          </p>

          <span className={styles.developedBy}>
            Desenvolvido por:{" "}
            <a
              href={siteConfig.nymbus}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.nymbus}
              aria-label="Nymbus Company — Desenvolvimento Web"
            >
              Nymbus Company
            </a>
          </span>
        </div>

        

        {/* Coluna Links */}
        <div className={styles.links}>
          <span className={styles.linksTitle}>Úteis</span>
          
          {/* NOVO: Link para a página principal (linktree) */}
          <Link
            href="/"
            className={styles.link}
            aria-label="Página principal de links"
          >
            Links
          </Link>
          
          {/* WhatsApp unificado para ambas as páginas */}
          <a
            href={siteConfig.whatsappLinks.geral}
            className={styles.link}
            target="_blank"
            aria-label="Entrar em contato pelo WhatsApp"
          >
            WhatsApp
          </a>
          
          {/* Instagram */}
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
            aria-label="Acessar Instagram de Geane Doralice"
          >
            Instagram
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          {/* A assinatura foi removida daqui, deixando apenas os direitos autorais */}
          <p className={styles.copy}>
            © 2026 {isCursos ? "GEANE DORALICE" : "GEANE DORALICE"}{" "}<br />
            Todos os direitos reservados.
          </p>

          <button
            className={styles.backTop}
            onClick={handleBackToTop}
            aria-label="Voltar ao topo da página"
          >
            Voltar ao topo ↑
          </button>
        </div>
      </div>
    </footer>
  );
}