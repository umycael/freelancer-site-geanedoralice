"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./about.module.css";

const containerVars = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};

const itemVars = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 0.61, 0.36, 1] as any } },
};

const imageVars = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: [0.22, 0.61, 0.36, 1] as any } },
};

const topics = [
  {
    id: 1,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
        <path d="M5 3v4M3 5h4"/>
      </svg>
    ),
    text: "Atendimento personalizado",
  },
  {
    id: 2,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="6"/>
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
      </svg>
    ),
    text: "Técnicas atualizadas",
  },
  {
    id: 3,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
      </svg>
    ),
    text: "Foco em naturalidade",
  },
  {
    id: 4,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
        <line x1="6" y1="2" x2="6" y2="4"/>
        <line x1="10" y1="2" x2="10" y2="4"/>
        <line x1="14" y1="2" x2="14" y2="4"/>
      </svg>
    ),
    text: "Ambiente acolhedor",
  },
];

export default function ProcedimentosAbout() {
  return (
    <section className={`section-gold ${styles.about}`} aria-label="Sobre — Geane Doralice">
      <div className={`container ${styles.grid}`}>
        {/* Foto */}
        <motion.div
          className={styles.imageWrapper}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={imageVars}
        >
          <Image
            src="/images/procedimentos/about/about.jpg" 
            alt="Geane Doralice sentada à mesa, com o queixo apoiado na mão"
            width={1440}
            height={1920}
            sizes="(max-width: 480px) calc(100vw - 40px), (max-width: 767px) 320px, 440px"
            className={styles.image} 
          />
          <div className={styles.imageAccent} aria-hidden="true" />
        </motion.div>

        {/* Conteúdo */}
        <motion.div
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVars}
        >
          <motion.span className={styles.eyebrow} variants={itemVars}>
            Sobre mim
          </motion.span>

          <motion.h2 className={styles.title} variants={itemVars}>
            Muito prazer, sou Geane Doralice.
          </motion.h2>

          <motion.p className={styles.text} variants={itemVars}>
            Especialista em epilação e design de sobrancelhas, com atuação
            baseada em dedicação, aperfeiçoamento constante e um cuidado que
            vai além do estético, proporcionando uma experiência leve,
            acolhedora e de confiança em cada atendimento.
          </motion.p>

          {/* Tópicos */}
          <motion.ul className={styles.topics} variants={containerVars} role="list">
            {topics.map((t) => (
              <motion.li key={t.id} className={styles.topic} variants={itemVars}>
                <span className={styles.topicIcon}>{t.icon}</span>
                <span className={styles.topicText}>{t.text}</span>
              </motion.li>
            ))}
          </motion.ul>

        </motion.div>
      </div>
    </section>
  );
}