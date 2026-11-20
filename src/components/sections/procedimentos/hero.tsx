"use client";

import { siteConfig } from "@/lib/site-config";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/button";
import styles from "./hero.module.css";

const containerVars = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};

const itemVars = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 0.61, 0.36, 1] as any } },
};

const imageVars = {
  hidden: { opacity: 0, x: 40, scale: 0.97 },
  visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.8, ease: [0.22, 0.61, 0.36, 1] as any, delay: 0.3 } },
};

export default function ProcedimentosHero() {
  return (
    <section className={`section-white ${styles.hero}`} aria-label="Hero — Procedimentos">
      <div className={`container ${styles.grid}`}>
        {/* Conteúdo */}
        <motion.div
          className={styles.content}
          initial="hidden"
          animate="visible"
          variants={containerVars}
        >
          <motion.span className={styles.eyebrow} variants={itemVars}>
            Epilação &amp; Design de Sobrancelhas
          </motion.span>

          <motion.h1 className={styles.title} variants={itemVars}>
            Cuidar de você é parte do meu propósito!
          </motion.h1>

          <motion.p className={styles.description} variants={itemVars}>
            Aqui, cada detalhe é pensado para valorizar sua beleza natural, com
            um atendimento leve, acolhedor e totalmente personalizado.
          </motion.p>

          <motion.p className={styles.complement} variants={itemVars}>
            <strong>Conheça nossos serviços:</strong> Epilação com Cera, Design de Sobrancelhas, Brow Lamination e Spa e Plástica dos Pés .
          </motion.p>

          <motion.div variants={itemVars}>
            <Button href={siteConfig.whatsappLinks.agendamento} target="_blank" variant="outline-gold" aria-label="Agendar horário pelo WhatsApp">
              Agende seu Horário
            </Button>
          </motion.div>
        </motion.div>

        {/* Foto */}
        <motion.div
          className={styles.imageWrapper}
          initial="hidden"
          animate="visible"
          variants={imageVars}
        >
          <Image
            src="/images/procedimentos/hero/hero.jpg" 
            alt="Geane Doralice de blusa dourada, com as mãos unidas à frente do corpo"
            width={1440}
            height={1920}
            sizes="(max-width: 767px) 320px, 440px"
            loading="eager"
            fetchPriority="high"
            className={styles.image} 
          />
          {/* Decorativo */}
          <div className={styles.imageDecor} aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
