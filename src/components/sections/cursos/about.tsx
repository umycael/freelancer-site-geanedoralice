"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, fadeLeft } from "@/components/ui/animated";
import styles from "./about.module.css";

const containerVars = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

export default function CursosAbout() {
  return (
    <section className={`section-white ${styles.about}`} aria-label="Sobre Geane Doralice — Cursos">
      <div className={`container ${styles.grid}`}>
        {/* Foto */}
        <motion.div
          className={styles.imageWrapper}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeLeft}
        >
          <Image
            src="/images/cursos/about/about.jpg" 
            alt="Geane Doralice de blusa dourada, com as mãos unidas, olhando para o lado"
            width={1440}
            height={1920}
            sizes="(max-width: 767px) 300px, 420px"
            className={styles.image} 
          />
          <div className={styles.imageAccent} aria-hidden="true" />
        </motion.div>

        {/* Conteúdo */}
        <motion.div
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={containerVars}
        >
          {/* NOVO: Eyebrow adicionado aqui */}
          <motion.span className={styles.eyebrow} variants={fadeUp}>
            Sua Mentora
          </motion.span>
          
          <motion.h2 className={styles.title} variants={fadeUp}>
            Sobre mim
          </motion.h2>

          <motion.p className={styles.highlight} variants={fadeUp}>
            Aprenda com quem já atua na área da sobrancelha e epilação há{" "}
            <strong>mais de 5 anos!</strong>
          </motion.p>

          <motion.p className={styles.text} variants={fadeUp}>
            Sou Geane Doralice, mentora de cursos e referência em minha cidade, São Caitano–PE. Sou reconhecida como uma das profissionais mais
             buscadas da cidade e destaque entre os Melhores do Ano.
          </motion.p>

          <motion.p className={styles.text} variants={fadeUp}>
            Sou especialista com mais de 15 certificações ao longo de minha
            carreira. Na área do Design, reuno desde cursos iniciantes até o
            Aperfeiçoamento Master, somando participações em congressos e
            treinamentos online para transferir a você a melhor experiência
            prática.
          </motion.p>

          <motion.p className={styles.text} variants={fadeUp}>
            Faço questão de ressaltar minhas origens impulsionada por não
            aceitar nada menos que o melhor para minha família, iniciei
            atendendo na minha cidade com atendimentos a domicílios e também,
            em minha própria casa!
          </motion.p>

          {/* Frase de destaque */}
          <motion.blockquote className={styles.quote} variants={fadeUp}>
            <span className={styles.quoteText}>
              &ldquo;Provando que são as suas decisões e não suas condições que
              definem o seu futuro.&rdquo;
            </span>
          </motion.blockquote>
        </motion.div>
      </div>
    </section>
  );
}
