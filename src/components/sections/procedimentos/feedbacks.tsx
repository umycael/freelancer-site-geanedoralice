"use client";

import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { motion, useReducedMotion, Variants } from "framer-motion";
import styles from "./feedbacks.module.css";

// Placeholders — substituir por screenshots/fotos reais em /public/images/geane/feedbacks/
const feedbacksData = [
  {
    id: 1,
    imagem: "/images/procedimentos/feedbacks/feedback-1.jpg",
    alt: "Depoimento no WhatsApp: cliente relata sobrancelhas mais preenchidas, definidas e naturais após o procedimento e os cuidados em casa.",
  },
  {
    id: 2,
    imagem: "/images/procedimentos/feedbacks/feedback-2.jpg",
    alt: "Depoimento no WhatsApp: cliente elogia o atendimento confortável e diz que voltará.",
  },
  {
    id: 3,
    imagem: "/images/procedimentos/feedbacks/feedback-3.jpg",
    alt: "Depoimento no WhatsApp: cliente agradece os atendimentos e destaca a confiança no trabalho de Geane e a renovação da autoestima.",
  },
  {
    id: 4,
    imagem: "/images/procedimentos/feedbacks/feedback-4.jpg",
    alt: "Depoimento no WhatsApp: cliente recomenda o design de sobrancelhas e a plástica dos pés, elogiando o cuidado e os resultados.",
  },
  {
    id: 5,
    imagem: "/images/procedimentos/feedbacks/feedback-5.jpg",
    alt: "Avaliação no Google: cliente elogia a dedicação e a competência de Geane; o estúdio agradece o carinho.",
  },
  {
    id: 6,
    imagem: "/images/procedimentos/feedbacks/feedback-6.jpg",
    alt: "Avaliação no Google: cliente destaca o atendimento, o cuidado, o profissionalismo e a qualidade dos serviços.",
  },
  {
    id: 7,
    imagem: "/images/procedimentos/feedbacks/feedback-7.jpg",
    alt: "Avaliação no Google: cliente elogia o profissionalismo de Geane e a valorização da beleza natural.",
  },
  {
    id: 8,
    imagem: "/images/procedimentos/feedbacks/feedback-8.jpg",
    alt: "Avaliação no Google: cliente elogia a dedicação e a competência de Geane e diz que faz seus procedimentos com ela.",
  },
  {
    id: 9,
    imagem: "/images/procedimentos/feedbacks/feedback-9.jpg",
    alt: "Avaliação no Google: cliente destaca a delicadeza e o carinho nos atendimentos.",
  },
  {
    id: 10,
    imagem: "/images/procedimentos/feedbacks/feedback-10.jpg",
    alt: "Avaliação no Google: cliente elogia o atendimento do começo ao fim.",
  },
  {
    id: 11,
    imagem: "/images/procedimentos/feedbacks/feedback-11.jpg",
    alt: "Avaliação no Google: cliente elogia os produtos de qualidade, o atendimento e o espaço aconchegante; o estúdio agradece.",
  },
  {
    id: 12,
    imagem: "/images/procedimentos/feedbacks/feedback-12.jpg",
    alt: "Avaliação no Google: cliente elogia o trabalho de Geane.",
  },
  {
    id: 13,
    imagem: "/images/procedimentos/feedbacks/feedback-13.jpg",
    alt: "Avaliação no Google: cliente recomenda o atendimento, o cuidado individual e os produtos utilizados.",
  },
  {
    id: 14,
    imagem: "/images/procedimentos/feedbacks/feedback-14.jpg",
    alt: "Avaliação no Google: cliente elogia o trabalho de Geane e o carinho em cada atendimento.",
  },
];

export default function ProcedimentosFeedbacks() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const shouldReduceMotion = useReducedMotion();
  const customEase = [0.22, 0.61, 0.36, 1] as const;

  const sectionVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: customEase },
    },
  };

  const carouselContainerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const slideVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: customEase },
    },
  };

  return (
    <motion.section
      className={`section-gold ${styles.section}`} // Usa o section-gold original
      aria-label="Feedbacks de clientes"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={sectionVariants}
    >
      {/* Header Centralizado - Preso ao container global */}
      <div className="container">
        <div className={styles.headerWrapper}>
          <motion.div variants={headerVariants} className={styles.lineAccent} />
          
          <motion.span variants={headerVariants} className={styles.eyebrow}>
            Experiência Aprovada
          </motion.span>
          
          <motion.h2 variants={headerVariants} className={styles.title}>
            Feedbacks que recebo!
          </motion.h2>
          
          <motion.p variants={headerVariants} className={styles.description}>
            O carinho de clientes que confiaram no meu trabalho e saíram ainda
            mais confiantes
          </motion.p>

          {/* Botões do Carrossel */}
          <motion.div variants={headerVariants} className={styles.controls}>
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={scrollPrev}
              className={styles.controlBtn}
              aria-label="Anterior"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={scrollNext}
              className={styles.controlBtn}
              aria-label="Próximo"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Trilho do Embla - 100% de largura para vazar na direita */}
      <div className={styles.emblaWrapper}>
        <div className={styles.embla} ref={emblaRef}>
          <motion.div className={styles.emblaContainer} variants={carouselContainerVariants}>
            {feedbacksData.map((item) => (
              <motion.div key={item.id} variants={slideVariants} className={styles.slide}>
                <div className={styles.card}>
                  <Image
                    fill
                    sizes="(max-width: 639px) 78vw, (max-width: 767px) 50vw, (max-width: 1023px) 36vw, 28vw"
                    src={item.imagem}
                    alt={item.alt}
                    className={styles.img}
                    loading="lazy"
                  />
                  <div className={styles.cardDecor} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Rodapé - Preso ao container global */}
      <div className="container">
        <div className={styles.footerNav}>
          <motion.div variants={headerVariants} className={styles.footerNavInner}>
            <span className={styles.footerText}>Deslize para explorar</span>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}