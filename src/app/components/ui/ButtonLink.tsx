import type { AnchorHTMLAttributes, ReactNode } from "react";

import styles from "@/app/page.module.scss";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({ children, className, variant = "primary", ...props }: ButtonLinkProps) {
  const variantClass = variant === "primary" ? styles.primaryButton : styles.secondaryButton;
  const classes = className ? `${variantClass} ${className}` : variantClass;

  return (
    <a className={classes} {...props}>
      <span className={styles.buttonLabel}>{children}</span>
      <span className={styles.buttonLabelClone} aria-hidden="true">{children}</span>
    </a>
  );
}
