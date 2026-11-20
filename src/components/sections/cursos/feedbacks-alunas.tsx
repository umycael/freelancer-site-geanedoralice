"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/section-title";
import { fadeUp, staggerContainer } from "@/components/ui/animated";
import styles from "./feedbacks-alunas.module.css";

// 1. Adicionamos a propriedade "image" com o caminho da foto na pasta public
const feedbacks = [
  {
    id: 1,
    name: "Rafaela Silva",
    role: "Aluna de Geane",
    text: "O curso superou minhas expectativas! A professora tem uma didática excelente e foca muito na biossegurança e na anatomia da pele. Amei tudo!",
    image: "/images/cursos/feedbacks/feedback-rafaela-silva.jpg", 
  },
  {
    id: 2,
    name: "Emanuela Carvalho",
    role: "Aluna de Geane",
    text: "O curso superou minhas expectativas e o conteúdo foi extremamente relevante. Parabéns pela organização e conteúdo! Saio com novas perspectivas e habilidades.",
    image: "/images/cursos/feedbacks/feedback-emanuela-carvalho.jpg",
  },
  {
    id: 3,
    name: "Rebeka Gonçalves",
    role: "Aluna de Geane",
    text: "O curso foi incrível do começo ao fim! A professora explica com muita clareza, tem muita paciência e transmite segurança em cada detalhe. Recomendo demais!",
    image: "/images/cursos/feedbacks/feedback-rebeka-goncalves.jpg",
  },
  {
    id: 4,
    name: "Rejane Santos",
    role: "Aluna de Geane",
    text: "Uma tarde de muito aprendizado e trocas de conhecimento. Saímos de capacitadas de lá, prontas para exercer mais excelência e profissionalismo nesta profissão.",
    image: "/images/cursos/feedbacks/feedback-rejane-santos.jpg",
  },
  {
    id: 5,
    name: "Silvana Oliveira",
    role: "Aluna de Geane",
    text: "Sua maneira de explicar tornou tudo mais leve, fácil de compreender e prazeroso de aprender. Foi muito mais do que um curso, foi uma experiência maravilhosa!",
    image: "/images/cursos/feedbacks/feedback-silvana-oliveira.jpg",
  },
  {
    id: 6,
    name: "Elivania Fonseca",
    role: "Aluna de Geane",
    text: "Dia maravilhoso! Com muitos aprendizados e uma excelente entrega daquilo que nos prometeu. Só tenho a agradecer a mentora, pela sua didática e ensinamento.",
    image: "/images/cursos/feedbacks/feedback-elivania-fonseca.jpg",
  },
  {
    id: 7,
    name: "Letícia Iracema",
    role: "Aluna de Geane",
    text: "Aei demais participar desse momento incrível e de muito aprendizado. Sem dúvidas, a melhor mentora de cursos de estética aqui da cidade e região!",
    image: "/images/cursos/feedbacks/feedback-leticia-iracema.jpg",
  },
  {
    id: 8,
    name: "Daniella Josefa",
    role: "Aluna de Geane",
    text: "Mais que uma professora, uma inspiração! Obrigada por compartilhar seus conhecimentos com tanto carinho e dedicação, amei demais e recomendo muito.",
    image: "/images/cursos/feedbacks/feedback-daniella-josefa.jpg",
  },
  {
    id: 9,
    name: "Maria Eduarda",
    role: "Aluna de Geane",
    text: "Foi uma experiência incrível! Aprendi muito, com explicações claras e muito carinho. Saio mais preparada para colocar em prática o que aprendi!",
    image: "/images/cursos/feedbacks/feedback-maria-eduarda.jpg",
  },
];

export default function CursosFeedbacks() {
  return (
    <section className={`section-gold ${styles.section}`} aria-label="O que dizem minhas alunas">
      <div className={`container ${styles.container}`}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <SectionTitle 
            eyebrow="Resultados Reais"
            title="O que dizem minhas alunas?"
            centered
            light
          />
        </motion.div>

        <motion.div 
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          {feedbacks.map((feedback) => (
            <motion.article key={feedback.id} className={styles.card} variants={fadeUp}>
              <div className={styles.stars} aria-label="Avaliação de 5 estrelas">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={styles.starIcon} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <p className={styles.text}>&ldquo;{feedback.text}&rdquo;</p>
              <div className={styles.author}>
                <div className={styles.avatar}>
                  {/* 2. O ImagePlaceholder foi substituído pela tag img puxando do array */}
                  <Image
                    width={48}
                    height={48}
                    sizes="48px"
                    src={feedback.image} 
                    alt={`Foto de ${feedback.name}`} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                  />
                </div>
                <div>
                  <h4 className={styles.name}>{feedback.name}</h4>
                  <span className={styles.role}>{feedback.role}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}