import type { HTMLAttributes, ReactNode } from "react";

type SectionSurface = "default" | "muted";
type SectionSpacing = "sm" | "md" | "lg";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  containerClassName?: string;
  background?: ReactNode;
  children: ReactNode;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  default: "bg-background",
  muted: "bg-surface border-y border-border",
};

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  sm: "py-10 sm:py-12",
  md: "py-14 sm:py-20",
  lg: "py-20 sm:py-28",
};

/**
 * Page section wrapper providing consistent horizontal container and vertical rhythm.
 */
export function Section({
  surface = "default",
  spacing = "md",
  className = "",
  containerClassName = "",
  background,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={`${background ? "relative overflow-hidden " : ""}${SURFACE_CLASSES[surface]} ${SPACING_CLASSES[spacing]} ${className}`.trim()}
      {...props}
    >
      {background ? (
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
          aria-hidden="true"
        >
          {background}
        </div>
      ) : null}
      <div
        className={`${background ? "relative z-10 " : ""}mx-auto w-full max-w-[84rem] px-5 sm:px-6 lg:px-8 ${containerClassName}`.trim()}
      >
        {children}
      </div>
    </section>
  );
}
