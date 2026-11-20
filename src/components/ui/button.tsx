import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline-gold" | "outline-white";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  className?: string;
  target?: AnchorHTMLAttributes<HTMLAnchorElement>["target"];
  rel?: string;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  onClick?: () => void;
  "aria-label"?: string;
}

export default function Button({
  children,
  variant = "primary",
  href,
  className = "",
  target,
  rel,
  type = "button",
  onClick,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classMap: Record<Variant, string> = {
    primary: "btn-primary",
    "outline-gold": "btn-outline-gold",
    "outline-white": "btn-outline-white",
  };

  const cls = `${classMap[variant]} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
