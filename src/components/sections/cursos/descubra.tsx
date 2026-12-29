"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/components/ui/animated";
import styles from "./descubra.module.css";

const eixos = [
  {
    num: "01",
    title: "Posicionamento de Elite",
    text: "Como se posicionar como a profissional mais requisitada da sua região, mesmo com muita concorrência.",
  },
  {
    num: "02",
    title: "Um Curso além da Técnica",
    text: "Nossos cursos, além de ensinarem técnicas nos procedimentos, também ensinam estratégias para encantar suas clientes no atendimento e, assim, fidelizá-las!",
  },
  {
    num: "03",
    title: "Fechamento de Vendas",
    text: "Técnicas de negociação que aumentam sua taxa de conversão de 30% para até 80%.",
  },
  {
    num: "04",
    title: "Escalabilidade",
    text: "Como expandir seu negócio e aumentar seu faturamento sem trabalhar mais horas.",
  },
];

const itemVars = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] as any } },
};

export default function CursosDescubra() {
  return (
    <section className={`section-white ${styles.section}`} aria-label="O que você vai descobrir">
      <div className="container">
        {/* Header */}
        <motion.div
          className={styles.header}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {/* NOVO: Eyebrow adicionado aqui */}
          <motion.span className={styles.eyebrow} variants={fadeUp}>
            Metodologia
          </motion.span>
          
          <motion.h2 className={styles.title} variants={fadeUp}>
            O que você vai descobrir
          </motion.h2>
          <motion.p className={styles.subtitle} variants={fadeUp}>
            Quatro eixos estratégicos para{" "}
            <strong>transformar sua carreira!</strong>
          </motion.p>
          <motion.p className={styles.description} variants={fadeUp}>
            Todos os cursos integram 4 especializações estratégicas e já
            transformou a vida profissional de diversas alunas em São Caitano–PE!
          </motion.p>
        </motion.div>

        {/* Eixos */}
        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
        >
          {eixos.map((e) => (
            <motion.div key={e.num} className={styles.eixo} variants={itemVars}>
              <div className={styles.eixoHeader}>
                <span className={styles.eixoNum}>{e.num}</span>
                <div className={styles.eixoLine} />
              </div>
              <h3 className={styles.eixoTitle}>{e.title}</h3>
              <p className={styles.eixoText}>{e.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
