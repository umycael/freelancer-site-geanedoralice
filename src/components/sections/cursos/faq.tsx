"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/section-title";
import FAQAccordion from "@/components/ui/faq-accordion";
import { fadeUp, staggerContainer } from "@/components/ui/animated";
import styles from "./faq.module.css";

const faqItems = [
  {
    question: "O curso oferece certificado?",
    answer: "Sim! Ao concluir todas as aulas e atividades, você receberá um Certificado de Conclusão Profissional válido em todo o território nacional, para você arrasar onde estiver e destacar no seu stúdio."
  },
  {
    question: "O curso ensina como conquistar clientes?",
    answer: "Sim! Além da parte técnica, você aprende estratégias para atrair clientes, divulgar seu trabalho nas redes sociais e se posicionar como profissional."
  },
  {
    question: "Sou iniciante, vou conseguir acompanhar?",
    answer: "Com certeza. Os métodos foram desenvolvidos pensando em quem está começando do zero absoluto. Ensino desde como segurar uma pinça até as técnicas mais avançadas das 3 áreas."
  },
  {
    question: "Como funciona o suporte para dúvidas?",
    answer: "Você contará com suporte pós-curso durante 3 meses, período em que poderá esclarecer suas dúvidas e receber orientações sempre que necessário, garantindo um aproveitamento do conteúdo aprendido."
  },
  {
    question: "Quais as formas de pagamento?",
    answer: "Aceitamos pagamentos via Pix, À Vista e Cartão de Crédito em até 18x Garantindo 100% de Segurança."
  }
];

export default function CursosFAQ() {
  return (
    <section className={`section-white ${styles.section}`} aria-label="Perguntas Frequentes">
      <div className={`container ${styles.container}`}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <SectionTitle 
            eyebrow="Ainda tem dúvidas?"
            title="Dúvidas frequentes"
            description="Confira as perguntas mais comuns de minhas seguidoras interessadas:"
            centered
          />
        </motion.div>

        <motion.div 
          className={styles.accordionWrapper}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
        >
          <FAQAccordion items={faqItems} />
        </motion.div>
      </div>
    </section>
  );
}
