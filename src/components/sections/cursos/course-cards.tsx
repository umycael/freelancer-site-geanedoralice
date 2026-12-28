"use client";

import { siteConfig } from "@/lib/site-config";

import { motion } from "framer-motion";
import Button from "@/components/ui/button";
import { fadeUp, staggerContainer } from "@/components/ui/animated";
import styles from "./course-cards.module.css";

const courses = [
  // 1º Card: Design de Sobrancelhas (Passou para cima)
  {
    id: "epilacao",
    popular: false,
    title: "Epilação",
    description: "Aprenda epilação nível Master com técnicas simples e protocolos que encantam suas clientes.",
    whatsappLink: siteConfig.whatsappLinks.cursoEpilacao,
    features: [
      "Biossegurança",
      "Ética Profissional",
      "Fototipo de Pele",
      "Patologias",
      "Contra Indicação",
      "Ficha de Anamnese",
      "Intercorrências",
      "Como agir se surgir Intercorrências",
      "2 Métodos de Cera (Hidrossolúvel e Rollon)",
      "Certificado Emoldurado",
      "Coffee Break",
      "Materiais Inclusos",
      "15 Horas de Duração",
      "Suporte Pós Curso por 3 meses via WhatsApp"
    ]
  },
  // 2º Card: Epilação (O popular agora fica no meio)
  {
    id: "design",
    popular: false,
    title: "Design de Sobrancelhas\n+ Spa Labial",
    description: "Domine sobrancelhas, henna e spa labial para transformar olhares e sorrisos.",
    whatsappLink: siteConfig.whatsappLinks.cursoSobrancelhas,
    features: [
      "Spa Lips Labial",
      "Mapeamento com Linha",
      "Utilização do Paquímetro",
      "Colorimetria",
      "Biossegurança",
      "Design com Pinça & Cera",
      "Aplicação de Henna",
      "Ética & Profissionalismo",
      "Apostila",
      "Certificado Emoldurado",
      "Coffee Break",
      "Materiais Inclusos",
      "15 Horas de Duração",
      "Suporte Pós Curso por 3 meses via WhatsApp"
    ]
  },
  // 3º Card: Spa e Plástica dos Pés (Mantido no final)
  {
    id: "spa-pes",
    popular: false,
    title: "Tratamento Podal e\nSpa Lucrativo",
    description: "Módulo internacional com instrutora autorizada da marca lore pé.",
    whatsappLink: siteConfig.whatsappLinks.cursoPes,
    features: [
      "Cronograma e Lista de Materiais",
      "Tratamento Podal",
      "Tratamento para Rachaduras e Fisuras abertas",
      "Tratamento para Micoses de unhas",
      "Spa dos Pés lucrativo",
      "Estudo sobre as camadas da pele",
      "Anatomia dos Pés",
      "Protocolos para Gestantes",
      "As contra indicações",
      "Patologias",
      "Óleos Essenciais e suas Indicações",
      "Ficha de Anamnese",
      "Certificado Emoldurado",
      "Coffee Break",
      "8 Horas de Duração",
      "Suporte Pós Curso por 3 meses via WhatsApp"
    ]
  }
];

export default function CursosCards() {
  return (
    <section className={`section-white ${styles.section}`} aria-label="Cursos Disponíveis">
      <div className={`container ${styles.container}`}>
        <motion.div
          className={styles.header}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.span className={styles.sectionEyebrow} variants={fadeUp}>
            Investimento
          </motion.span>
          <motion.h2 className={styles.sectionTitle} variants={fadeUp}>
            Escolha a formação ideal para você!
          </motion.h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          {courses.map((course) => (
            <motion.article
              key={course.id}
              className={`${styles.card} ${course.popular ? styles.popularCard : ''}`}
              variants={fadeUp}
            >
              {course.popular && (
                <div className={styles.popularBadge}>Mais popular</div>
              )}

              <div className={styles.cardHeader}>
                <span className={styles.eyebrow}>Formação Completa</span>
                <h3 className={styles.title}>{course.title}</h3>
                <p className={styles.description}>{course.description}</p>
              </div>

              <ul className={styles.featureList} role="list">
                {course.features.map((feature, idx) => (
                  <li key={idx} className={styles.featureItem}>
                    <svg className={styles.checkIcon} viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M14 7L8.5 12.5L6 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className={styles.cardFooter}>
                <Button
                  href={course.whatsappLink}
                  variant="outline-gold"
                  className={styles.ctaBtn}
                  target="_blank" /* É recomendável adicionar target="_blank" para abrir em nova aba */
                >
                  Tenho interesse!
                </Button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className={styles.paymentInfo}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.8 }}
          variants={fadeUp}
        >
          <svg className={styles.shieldIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p>
            Aceitamos pagamentos via:<br /><strong>Pix<br />À Vista<br />Cartão de Crédito</strong>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
