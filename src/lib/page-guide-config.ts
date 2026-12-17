import { CHARACTER_POSE_IDS, type CharacterPoseId } from "@/lib/character-ids";

export interface PageGuideRouteRule {
  pattern: string;
  match: "exact" | "prefix";
  poseId: CharacterPoseId;
}

// TODO: Adjust route-to-pose mappings if new marketing pages are added
export const PAGE_GUIDE_ROUTES: readonly PageGuideRouteRule[] = [
  { pattern: "/products", match: "exact", poseId: CHARACTER_POSE_IDS.point },
  { pattern: "/products/crams", match: "exact", poseId: CHARACTER_POSE_IDS.point },
  { pattern: "/products/reache", match: "exact", poseId: CHARACTER_POSE_IDS.knock },
  { pattern: "/services", match: "prefix", poseId: CHARACTER_POSE_IDS.toolbox },
  { pattern: "/about", match: "exact", poseId: CHARACTER_POSE_IDS.wave },
  { pattern: "/blog", match: "exact", poseId: CHARACTER_POSE_IDS.read },
  { pattern: "/contact", match: "exact", poseId: CHARACTER_POSE_IDS.card },
] as const;

// TODO: Tune entrance/idle timing and offsets after visual review
export const PAGE_GUIDE_TIMING = {
  enterDuration: 0.6,
  enterOffsetX: 48,
  idleBobY: -4,
  idleBobDuration: 2.4,
} as const;

// TODO: Tune desktop sizes and margins if page layouts change
export const PAGE_GUIDE_LAYOUT = {
  /** Hidden on <768px to prevent overlapping mobile text, forms, and footers. */
  minWidthQuery: "(min-width: 768px)",
  /** Keeps art below sticky header (z-40) and modals (z-50). */
  zIndexClass: "z-30",
  /** ~144px on narrow desktop (md..lg), 204px on wide desktop (lg+). */
  characterSizeClass: "h-[144px] w-[86px] lg:h-[204px] lg:w-[122px]",
  positionClass: "bottom-4 right-4 lg:bottom-6 lg:right-6",
} as const;

/**
 * Resolves the PageGuide pose for a given pathname, or null when no guide
 * should be displayed (Home, blog posts, auth, dashboard, legal, dev).
 */
export function getPageGuidePose(pathname: string): CharacterPoseId | null {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  for (const rule of PAGE_GUIDE_ROUTES) {
    if (rule.match === "exact" && normalized === rule.pattern) {
      return rule.poseId;
    }
    if (
      rule.match === "prefix" &&
      (normalized === rule.pattern || normalized.startsWith(`${rule.pattern}/`))
    ) {
      return rule.poseId;
    }
  }

  return null;
}
