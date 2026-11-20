import type { ReactNode } from "react";
import styles from "./image-placeholder.module.css";

interface ImagePlaceholderProps {
  aspectRatio?: string;
  label?: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Placeholder visual para imagens que serão substituídas pela cliente.
 * Preserva o aspecto correto e exibe um rótulo identificador.
 */
export default function ImagePlaceholder({
  aspectRatio = "3 / 4",
  label = "Foto",
  className = "",
  children,
}: ImagePlaceholderProps) {
  return (
    <div
      className={`${styles.placeholder} ${className}`}
      style={{ aspectRatio }}
      aria-label={label}
      role="img"
    >
      <div className={styles.inner}>
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={styles.icon}
        >
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1" />
          <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="1" />
          <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
        <span className={styles.label}>{label}</span>
        {children}
      </div>
    </div>
  );
}
