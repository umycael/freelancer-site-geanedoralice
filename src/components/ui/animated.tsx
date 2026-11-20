"use client";

import { motion, type Variants, type MotionProps } from "framer-motion";
import type { ElementType, ReactNode } from "react";

/* ── Variants pré-definidas ─────────────────────────────── */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 0.61, 0.36, 1] as [number, number, number, number] },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.22, 0.61, 0.36, 1] as any },
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.22, 0.61, 0.36, 1] as any },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 0.61, 0.36, 1] as any },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const staggerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

/* ── Componente utilitário ───────────────────────────────── */

interface AnimatedProps extends Omit<MotionProps, "as"> {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  variants?: Variants;
  delay?: number;
  once?: boolean;
  amount?: number;
}

export function Animated({
  children,
  as: Tag = "div",
  className,
  variants = fadeUp,
  delay = 0,
  once = true,
  amount = 0.15,
  ...rest
}: AnimatedProps) {
  const MotionTag = (motion as any)[Tag as string] || motion.div;

  const variantsWithDelay: any = delay
    ? {
        hidden: variants.hidden as object,
        visible: {
          ...(variants.visible as object),
          transition: {
            ...((variants.visible as { transition?: object })?.transition ?? {}),
            delay,
          },
        },
      }
    : variants;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variantsWithDelay}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/** Container com stagger para filhos animados */
export function AnimatedGroup({
  children,
  as: Tag = "div",
  className,
  variants = staggerContainer,
  once = true,
  amount = 0.1,
  ...rest
}: AnimatedProps) {
  const MotionTag = (motion as any)[Tag as string] || motion.div;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
