"use client";

import { siteConfig } from "@/lib/site-config";

import { motion } from "framer-motion";
import Button from "@/components/ui/button";
import { staggerContainer, fadeUp } from "@/components/ui/animated";
import styles from "./cta-section.module.css";

export default function ProcedimentosCTA() {
  return (
    <section className={styles.section} aria-label="Agendar horário — CTA">
      {/* Elemento decorativo */}
      <div className={styles.decor} aria-hidden="true">
       
      
        <div className={styles.decorOrb} />
      </div>

      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={staggerContainer}
        >
          <motion.span className={styles.eyebrow} variants={fadeUp}>
            Um momento só seu
          </motion.span>

          <motion.h2 className={styles.headline} variants={fadeUp}>
            Agora é a sua vez
            <br />
            <em>de se cuidar!</em>
          </motion.h2>

          <motion.p className={styles.description} variants={fadeUp}>
            Agende seu horário e tenha um atendimento pensado nos mínimos
            detalhes para valorizar sua beleza com naturalidade, cuidado e
            precisão.
          </motion.p>

          <motion.div className={styles.cardFooter} variants={fadeUp}>
            <Button
              href={siteConfig.whatsappLinks.agendamento}
              target="_blank"
              variant="outline-gold"
              className={styles.ctaBtn}
              aria-label="Agendar horário pelo WhatsApp"
            >
              Agendar meu Horário
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
