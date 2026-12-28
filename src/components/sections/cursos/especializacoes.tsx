"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/components/ui/animated";
import styles from "./especializacoes.module.css";

const especializacoes = [
  {
    num: "01",
    title: "Epilação",
    description:
      "Domine a arte da epilação com cera, com métodos de alto padrão. Entregue resultados impecáveis com máximo conforto, elevando o nível e o lucro do seu estúdio!",
  },
  {
  num: "02",
  title: (<>Design de Sobrancelhas +<br />Spa Labial</>
  ),
  description:
    "Domine o design de sobrancelhas e spa labial com técnicas de alto padrão! Atraia mais clientes e conquiste sua independência financeira com essa formação exclusiva.",
},
  {
    num: "03",
    title: "Tratamento Podal e Spa Lucrativo",
    description:
      "Um curso a nível internacional, com instrutora autorizada pela marca Lore Pé. Com baixo investimento e, o melhor, você já sai com o kit básico como bônus, incluso no valor do curso!",
  },
];

const cardVars = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 0.61, 0.36, 1] as any } },
};

export default function CursosEspecializacoes() {
  return (
    <section className={`section-gold ${styles.section}`} aria-label="Especializações disponíveis">
      <div className="container">
        {/* Header */}
        <motion.div
          className={styles.header}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.span className={styles.eyebrow} variants={fadeUp}>
            Especializações
          </motion.span>
          <motion.h2 className={styles.title} variants={fadeUp}>
            Áreas de formação
          </motion.h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } } }}
        >
          {especializacoes.map((e) => (
            <motion.article key={e.num} className={styles.card} variants={cardVars}>
              <span className={styles.cardNum}>{e.num}</span>
              <h3 className={styles.cardTitle}>{e.title}</h3>
              <p className={styles.cardText}>{e.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
