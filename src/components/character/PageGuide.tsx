"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import {
  CHARACTER_PART_IDS,
  CHARACTER_POSE_LIST,
  CHARACTER_ROOT_ID,
  type CharacterPoseId,
} from "@/lib/character-ids";
import {
  getPageGuidePose,
  PAGE_GUIDE_LAYOUT,
  PAGE_GUIDE_TIMING,
} from "@/lib/page-guide-config";
import {
  useSkipAnimation,
  writeSkipAnimationPreference,
} from "@/lib/skip-animation";

interface PageGuideProps {
  characterSvg: string;
}

function playPoseGesture(poseEl: Element, poseId: CharacterPoseId) {
  const tl = gsap.timeline({ delay: 0.15 });

  if (poseId === "nod-pose-wave") {
    tl.fromTo(
      poseEl,
      { rotation: -6, transformOrigin: "20% 80%" },
      { rotation: 10, duration: 0.32, yoyo: true, repeat: 3, ease: "sine.inOut" }
    ).to(poseEl, { rotation: 0, duration: 0.2, ease: "power2.out" });
  } else if (poseId === "nod-pose-point") {
    tl.fromTo(
      poseEl,
      { x: -8, rotation: -4, transformOrigin: "10% 50%" },
      { x: 4, rotation: 0, duration: 0.4, ease: "power2.out" }
    ).to(poseEl, { x: 0, duration: 0.2, ease: "power2.out" });
  } else if (poseId === "nod-pose-knock") {
    tl.fromTo(
      poseEl,
      { rotation: 0, transformOrigin: "20% 60%" },
      { rotation: -10, duration: 0.18, yoyo: true, repeat: 3, ease: "power1.inOut" }
    );
  } else if (poseId === "nod-pose-toolbox") {
    tl.fromTo(
      poseEl,
      { y: 8, opacity: 0.7 },
      { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
    );
  } else if (poseId === "nod-pose-card") {
    tl.fromTo(
      poseEl,
      { y: 8, rotation: -5, transformOrigin: "20% 70%" },
      { y: 0, rotation: 0, duration: 0.4, ease: "power2.out" }
    );
  } else if (poseId === "nod-pose-read") {
    tl.fromTo(
      poseEl,
      { y: 6, rotation: 4, transformOrigin: "20% 70%" },
      { y: 0, rotation: 0, duration: 0.45, ease: "power2.out" }
    );
  }

  return tl;
}

/**
 * Lightweight, persistent page guide character shown on mapped marketing routes.
 * Hidden on mobile (<768px), unmapped routes, and when animations are skipped.
 */
export function PageGuide({ characterSvg }: PageGuideProps) {
  const pathname = usePathname() ?? "/";
  const poseId = getPageGuidePose(pathname);
  const skipped = useSkipAnimation();

  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!poseId || skipped) return;
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    const applyPose = () => {
      for (const pose of CHARACTER_POSE_LIST) {
        const el = stage.querySelector<HTMLElement>(`#${pose.id}`);
        if (el) {
          el.style.display = pose.id === poseId ? "inline" : "none";
        }
      }
      const armRight = stage.querySelector<HTMLElement>(
        `#${CHARACTER_PART_IDS.armRight}`
      );
      if (armRight) {
        armRight.style.display = "none";
      }
    };

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        applyPose();
        gsap.set(stage, { x: 0, y: 0, opacity: 1 });
      });

      mm.add(
        `${PAGE_GUIDE_LAYOUT.minWidthQuery} and (prefers-reduced-motion: no-preference)`,
        () => {
          applyPose();

          gsap.fromTo(
            stage,
            { x: PAGE_GUIDE_TIMING.enterOffsetX, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: PAGE_GUIDE_TIMING.enterDuration,
              ease: "power2.out",
            }
          );

          const activePoseEl = stage.querySelector(`#${poseId}`);
          if (activePoseEl) {
            playPoseGesture(activePoseEl, poseId);
          }

          const nodRoot = stage.querySelector(`#${CHARACTER_ROOT_ID}`);
          if (nodRoot) {
            gsap.to(nodRoot, {
              y: PAGE_GUIDE_TIMING.idleBobY,
              duration: PAGE_GUIDE_TIMING.idleBobDuration,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: PAGE_GUIDE_TIMING.enterDuration,
            });
          }
        }
      );
    }, container);

    return () => {
      ctx.revert();
    };
  }, [pathname, poseId, skipped]);

  if (!poseId || skipped) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      data-page-guide
      data-pose={poseId}
      className={`pointer-events-none fixed hidden select-none md:block ${PAGE_GUIDE_LAYOUT.positionClass} ${PAGE_GUIDE_LAYOUT.zIndexClass}`}
    >
      <div className="relative flex flex-col items-end">
        <button
          type="button"
          aria-label="Hide character"
          title="Hide character"
          onClick={() => writeSkipAnimationPreference(true)}
          className="pointer-events-auto mb-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface/90 text-xs font-medium text-muted shadow-xs transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span aria-hidden="true">&times;</span>
        </button>

        <div
          ref={stageRef}
          aria-hidden="true"
          className={PAGE_GUIDE_LAYOUT.characterSizeClass}
          dangerouslySetInnerHTML={{ __html: characterSvg }}
        />
      </div>
    </div>
  );
}
