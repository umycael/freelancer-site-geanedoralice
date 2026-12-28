"use client";

import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { motion, useReducedMotion, Variants } from "framer-motion";
import styles from "./resultados.module.css";

// Dados dos resultados (Fotos únicas)
const resultadosData = [
  {
    id: 1,
    imagem: "/images/procedimentos/resultados/resultado-1.jpg",
    alt: "Sobrancelhas com os fios alinhados após brow lamination",
  },
  {
    id: 2,
    imagem: "/images/procedimentos/resultados/resultado-2.jpg",
    alt: "Axila após epilação, sem pelos visíveis",
  },
  {
    id: 3,
    imagem: "/images/procedimentos/resultados/resultado-3.jpg",
    alt: "Design personalizado de sobrancelhas, com contorno definido",
  },
  {
    id: 4,
    imagem: "/images/procedimentos/resultados/resultado-4.jpg",
    alt: "Detalhe de sobrancelha após brow lamination, com fios penteados para cima",
  },
  {
    id: 5,
    imagem: "/images/procedimentos/resultados/resultado-5.jpg",
    alt: "Lábios com acabamento brilhante após spa labial",
  },
  {
    id: 6,
    imagem: "/images/procedimentos/resultados/resultado-6.jpg",
    alt: "Sobrancelhas preenchidas com henna",
  },
  {
    id: 7,
    imagem: "/images/procedimentos/resultados/resultado-7.jpg",
    alt: "Comparação das plantas dos pés antes e depois da plástica dos pés",
  },
  {
    id: 8,
    imagem: "/images/procedimentos/resultados/resultado-8.jpg",
    alt: "Detalhe de lábios com acabamento brilhante após spa labial",
  },
  {
    id: 9,
    imagem: "/images/procedimentos/resultados/resultado-9.jpg",
    alt: "Detalhes de um resultado de um tratamento podal",
  }
];

export default function ProcedimentosResultados() {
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
      className={`section-white ${styles.section}`}
      aria-label="Resultados de Atendimentos"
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
            Resultados Reais
          </motion.span>
          
          <motion.h2 variants={headerVariants} className={styles.title}>
            Resultados que valorizam!
          </motion.h2>
          
          <motion.p variants={headerVariants} className={styles.description}>
            Veja alguns dos procedimentos reais, sempre focados na beleza natural e em elevar ainda mais a autoestima das nossas clientes.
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
            {resultadosData.map((item) => (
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