import Image from "next/image";
import { siteContent } from "@/content/site";

export interface BrandMarkProps {
  priority?: boolean;
  size?: "sm" | "md";
}

/**
 * NodNul brand lockup with the logo mark and site name in separate spans.
 * Uses a light translucent backing on the logo span so the purple transparent SVG
 * remains legible on both light and dark surfaces.
 */
export function BrandMark({ priority = false, size = "md" }: BrandMarkProps) {
  const imageClass = size === "sm" ? "h-6 w-auto" : "h-7 w-auto";
  const textClass =
    size === "sm"
      ? "text-base font-bold tracking-tight text-foreground"
      : "text-lg font-bold tracking-tight text-foreground";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white/95 p-1 ring-1 ring-black/5">
        <Image
          src={siteContent.brand.logoSrc}
          alt=""
          width={42}
          height={30}
          priority={priority}
          className={imageClass}
        />
      </span>
      <span className={textClass}>{siteContent.brand.name}</span>
    </span>
  );
}
