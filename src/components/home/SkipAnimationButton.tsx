"use client";

import { usePathname } from "next/navigation";
import {
  useSkipAnimation,
  writeSkipAnimationPreference,
} from "@/lib/skip-animation";

/**
 * Visible toggle placed second in the Home page tab order (right after
 * "Skip to content") so keyboard and mouse users can disable character
 * animation and persist that choice for the session.
 */
export function SkipAnimationButton() {
  const pathname = usePathname();
  const skipped = useSkipAnimation();

  if (pathname !== "/") {
    return null;
  }

  function handleToggle() {
    writeSkipAnimationPreference(!skipped);
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={skipped}
      className="fixed top-20 right-4 z-40 rounded-full border border-border-strong bg-background/95 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {skipped ? "Resume animation" : "Skip animation"}
    </button>
  );
}
