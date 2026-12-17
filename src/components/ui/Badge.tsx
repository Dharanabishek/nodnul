import type { HTMLAttributes, ReactNode } from "react";

type BadgeVariant = "primary" | "neutral" | "outline";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  primary: "bg-primary-soft text-primary border border-primary-border",
  neutral: "bg-surface text-muted border border-border",
  outline: "bg-transparent text-foreground border border-border-strong",
};

/**
 * Compact status or category label.
 */
export function Badge({
  variant = "primary",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${VARIANT_CLASSES[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
