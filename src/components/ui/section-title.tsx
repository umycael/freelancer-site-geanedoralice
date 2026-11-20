import type { ReactNode } from "react";
import styles from "./section-title.module.css";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string | ReactNode;
  centered?: boolean;
  light?: boolean; // usa texto branco (seções douradas)
  className?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  centered = false,
  light = false,
  className = "",
}: SectionTitleProps) {
  return (
    <div
      className={`${styles.wrapper} ${centered ? styles.centered : ""} ${light ? styles.light : ""} ${className}`}
    >
      {eyebrow && (
        <span className={styles.eyebrow}>{eyebrow}</span>
      )}
      <h2 className={styles.title}>{title}</h2>
      {description && (
        <p className={styles.description}>{description}</p>
      )}
    </div>
  );
}
