"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./image-carousel.module.css";

interface CarouselImage {
  src: string;
  alt: string;
}

interface ImageCarouselProps {
  images: CarouselImage[];
  aspectRatio?: "3/4" | "1/1" | "16/9";
}

export default function ImageCarousel({
  images,
  aspectRatio = "3/4",
}: ImageCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const diffX = useRef(0);
  const total = images.length;

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total);
  }, [total]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [prev, next]);

  // Touch handlers
  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    diffX.current = e.touches[0].clientX - startX.current;
  };

  const onTouchEnd = () => {
    if (diffX.current > 50) prev();
    else if (diffX.current < -50) next();
    diffX.current = 0;
  };

  // Mouse drag
  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    diffX.current = e.clientX - startX.current;
  };

  const onMouseUp = () => {
    if (!isDragging) return;
    if (diffX.current > 50) prev();
    else if (diffX.current < -50) next();
    diffX.current = 0;
    setIsDragging(false);
  };

  if (images.length === 0) return null;

  return (
    <div className={styles.wrapper}>
      {/* Viewport */}
      <div
        className={styles.viewport}
        style={{ aspectRatio: aspectRatio.replace("/", " / ") }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={() => { if (isDragging) { setIsDragging(false); diffX.current = 0; } }}
        role="region"
        aria-label="Carrossel de imagens"
        tabIndex={0}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className={`${styles.slide} ${i === current ? styles.active : ""}`}
            aria-hidden={i !== current}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 480px"
              style={{ objectFit: "cover", userSelect: "none" }}
              draggable={false}
            />
          </div>
        ))}
      </div>

      {/* Controles */}
      <div className={styles.controls}>
        <button
          className={styles.arrow}
          onClick={prev}
          aria-label="Imagem anterior"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Indicadores */}
        <div className={styles.dots} role="tablist" aria-label="Selecionar imagem">
          {images.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Imagem ${i + 1}`}
              className={`${styles.dot} ${i === current ? styles.dotActive : ""}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>

        <button
          className={styles.arrow}
          onClick={next}
          aria-label="Próxima imagem"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Counter */}
      <p className={styles.counter} aria-live="polite">
        {current + 1} / {total}
      </p>
    </div>
  );
}
