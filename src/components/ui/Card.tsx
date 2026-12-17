import type { HTMLAttributes, ReactNode } from "react";

type CardVariant = "default" | "muted";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: "bg-surface-elevated border border-border",
  muted: "bg-surface border border-border",
};

/**
 * Simple surface container for grouped content, features, or articles.
 */
export function Card({
  variant = "default",
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-lg p-6 ${VARIANT_CLASSES[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
