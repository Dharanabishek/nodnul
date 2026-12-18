import Image from "next/image";
import { siteContent } from "@/content/site";

export interface BrandMarkProps {
  priority?: boolean;
  size?: "sm" | "md";
}

/**
 * NodNul brand lockup with the transparent logo mark and site name in separate spans.
 */
export function BrandMark({ priority = false, size = "md" }: BrandMarkProps) {
  const imageClass = size === "sm" ? "h-6 w-auto" : "h-7 w-auto";
  const textClass =
    size === "sm"
      ? "text-base font-bold tracking-tight text-foreground"
      : "text-lg font-bold tracking-tight text-foreground";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="inline-flex shrink-0 items-center justify-center">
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
