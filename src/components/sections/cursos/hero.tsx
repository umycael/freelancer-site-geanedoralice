"use client";

import { siteConfig } from "@/lib/site-config";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/button";
import styles from "./hero.module.css";

const containerVars = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
};

const itemVars = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 0.61, 0.36, 1] as any } },
};

const imageVars = {
  hidden: { opacity: 0, x: 40, scale: 0.97 },
  visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.8, ease: [0.22, 0.61, 0.36, 1] as any, delay: 0.3 } },
};

export default function CursosHero() {
  return (
    <section className={`section-gold ${styles.hero}`} aria-label="Hero — Cursos Profissionais">
      <div className={`container ${styles.grid}`}>
        {/* Conteúdo */}
        <motion.div
          className={styles.content}
          initial="hidden"
          animate="visible"
          variants={containerVars}
        >
          <motion.span className={styles.eyebrow} variants={itemVars}>
            Formação Profissional
          </motion.span>

          <motion.h1 className={styles.title} variants={itemVars}>
            Torne-se uma profissional de design de sobrancelhas  e conquiste sua própria
            liberdade financeira.
          </motion.h1>

          <motion.p className={styles.description} variants={itemVars}>
           Transforme sua paixão na área da beleza por renda e venha ter o faturamento que você sempre sonhou!
          </motion.p>

          <motion.p className={styles.impact} variants={itemVars}>
            <strong>Conquistando o seu próprio tempo e a sua liberdade!</strong>
          </motion.p>

          <motion.div variants={itemVars}>
            <Button href={siteConfig.whatsappLinks.cursos} target="_blank" variant="outline-white" aria-label="Entrar em contato pelo WhatsApp">
              Meu Contato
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
            src="/images/cursos/hero/hero.jpg" 
            alt="Geane Doralice de blusa dourada, com os braços cruzados"
            width={1440}
            height={1920}
            sizes="(max-width: 767px) 300px, 420px"
            loading="eager"
            fetchPriority="high"
            className={styles.image} 
          />
          <div className={styles.imageDecor} aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
