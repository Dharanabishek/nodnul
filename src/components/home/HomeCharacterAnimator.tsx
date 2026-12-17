"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CHARACTER_LIMB_IDS,
  CHARACTER_PART_IDS,
  CHARACTER_POSE_LIST,
  CHARACTER_ROOT_ID,
  type CharacterPoseId,
} from "@/lib/character-ids";
import {
  CHARACTER_WAYPOINTS,
  MOBILE_WAYPOINTS,
} from "@/lib/character-waypoints";
import { useSkipAnimation } from "@/lib/skip-animation";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Client-only GSAP ScrollTrigger controller for the inline Nod character on /.
 * Cleans up completely via gsap.context / gsap.matchMedia on unmount or skip.
 */
export function HomeCharacterAnimator() {
  const skipped = useSkipAnimation();

  useEffect(() => {
    const slot = document.getElementById("character-slot");
    const stage = document.getElementById("nod-stage");
    if (!slot || !stage) return;

    if (skipped) {
      slot.style.display = "none";
      return;
    }

    const svg = stage.querySelector("svg");
    const nodRoot = document.getElementById(CHARACTER_ROOT_ID);
    const armLeft = document.getElementById(CHARACTER_PART_IDS.armLeft);
    const armRight = document.getElementById(CHARACTER_PART_IDS.armRight);
    const legLeft = document.getElementById(CHARACTER_PART_IDS.legLeft);
    const legRight = document.getElementById(CHARACTER_PART_IDS.legRight);

    if (!svg || !nodRoot || !armLeft || !armRight || !legLeft || !legRight) {
      return;
    }

    let cancelled = false;
    let activePoseTl: gsap.core.Timeline | null = null;
    let walkTl: gsap.core.Timeline | null = null;
    let idleTl: gsap.core.Tween | null = null;
    let stopWalkTimer: ReturnType<typeof setTimeout> | null = null;

    const clearWalkTimer = () => {
      if (stopWalkTimer) {
        clearTimeout(stopWalkTimer);
        stopWalkTimer = null;
      }
    };

    const activatePose = (poseId: CharacterPoseId) => {
      activePoseTl?.kill();
      activePoseTl = null;

      for (const pose of CHARACTER_POSE_LIST) {
        const el = document.getElementById(pose.id);
        if (!el) continue;
        el.style.display = pose.id === poseId ? "inline" : "none";
      }

      // Every pose replaces the standing right arm in nod-character.svg
      armRight.style.display = "none";

      const activeEl = document.getElementById(poseId);
      if (!activeEl) return;

      const tl = gsap.timeline();
      if (poseId === "nod-pose-wave") {
        tl.fromTo(
          activeEl,
          { rotation: -6, transformOrigin: "20% 80%" },
          { rotation: 10, duration: 0.35, yoyo: true, repeat: 3, ease: "sine.inOut" }
        ).to(activeEl, { rotation: 0, duration: 0.2, ease: "power2.out" });
      } else if (poseId === "nod-pose-point") {
        tl.fromTo(
          activeEl,
          { x: -8, rotation: -4, transformOrigin: "10% 50%" },
          { x: 6, rotation: 0, duration: 0.4, ease: "power2.out" }
        );
      } else if (poseId === "nod-pose-knock") {
        tl.fromTo(
          activeEl,
          { rotation: 0, transformOrigin: "20% 60%" },
          { rotation: -10, duration: 0.18, yoyo: true, repeat: 3, ease: "power1.inOut" }
        );
      } else if (poseId === "nod-pose-toolbox") {
        tl.fromTo(
          activeEl,
          { y: 8, opacity: 0.7 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
        );
      } else if (poseId === "nod-pose-card") {
        tl.fromTo(
          activeEl,
          { y: 8, rotation: -5, transformOrigin: "20% 70%" },
          { y: 0, rotation: 0, duration: 0.4, ease: "power2.out" }
        );
      }
      activePoseTl = tl;
    };

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: reduce)", () => {
        slot.style.display = "none";
        return () => {
          slot.style.display = "";
        };
      });

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          slot.style.display = "";

          const first = CHARACTER_WAYPOINTS[0];
          const last = CHARACTER_WAYPOINTS[CHARACTER_WAYPOINTS.length - 1];
          const firstSection = document.querySelector(
            `section[data-scene="${first.sceneId}"]`
          );
          const lastSection = document.querySelector(
            `section[data-scene="${last.sceneId}"]`
          );
          if (!firstSection || !lastSection) return;

          // Clear static fallback positioning and place at scene 1 waypoint
          gsap.set(stage, {
            right: "auto",
            top: 0,
            left: 0,
            x: () => (first.xVw / 100) * window.innerWidth,
            y: () => (first.yVh / 100) * window.innerHeight,
            scale: first.scale,
            opacity: 1,
            transformOrigin: "50% 50%",
          });
          gsap.set(svg, { scaleX: first.facing, transformOrigin: "50% 50%" });

          // Top-center pivot for every limb
          const limbs = CHARACTER_LIMB_IDS.map((id) =>
            document.getElementById(id)
          ).filter((el): el is HTMLElement => Boolean(el));
          gsap.set(limbs, { rotation: 0, transformOrigin: "50% 0%" });

          // Subtle standing idle bob
          idleTl = gsap.to(nodRoot, {
            y: -5,
            duration: 1.8,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });

          // Walk cycle timeline: ~20deg swing, alternating arm/leg pairs
          walkTl = gsap
            .timeline({ paused: true, repeat: -1 })
            .to([armLeft, legRight], {
              rotation: 20,
              duration: 0.22,
              ease: "sine.inOut",
            })
            .to(
              [armRight, legLeft],
              { rotation: -20, duration: 0.22, ease: "sine.inOut" },
              "<"
            )
            .to([armLeft, legRight], {
              rotation: -20,
              duration: 0.22,
              ease: "sine.inOut",
            })
            .to(
              [armRight, legLeft],
              { rotation: 20, duration: 0.22, ease: "sine.inOut" },
              "<"
            );

          const triggerWalkOnScroll = () => {
            if (!walkTl) return;
            if (!walkTl.isActive()) {
              walkTl.play();
            }
            clearWalkTimer();
            stopWalkTimer = setTimeout(() => {
              walkTl?.pause();
              gsap.to(limbs, {
                rotation: 0,
                duration: 0.22,
                ease: "power2.out",
                overwrite: "auto",
              });
            }, 200);
          };

          // Single scrubbed timeline moving Nod between the 5 waypoints
          const moveTl = gsap.timeline({
            scrollTrigger: {
              trigger: firstSection,
              start: "top top",
              endTrigger: lastSection,
              end: "bottom bottom",
              scrub: 0.45,
              invalidateOnRefresh: true,
              onUpdate: () => {
                triggerWalkOnScroll();
              },
            },
          });

          for (let i = 1; i < CHARACTER_WAYPOINTS.length; i += 1) {
            const next = CHARACTER_WAYPOINTS[i];

            moveTl.to(stage, {
              x: () => (next.xVw / 100) * window.innerWidth,
              y: () => (next.yVh / 100) * window.innerHeight,
              scale: next.scale,
              duration: 1,
              ease: "none",
            });
          }

          // Scene-by-scene gesture & facing triggers (reversible on scroll up)
          activatePose(first.pose);
          for (const wp of CHARACTER_WAYPOINTS) {
            const section = document.querySelector(
              `section[data-scene="${wp.sceneId}"]`
            );
            if (!section) continue;
            ScrollTrigger.create({
              trigger: section,
              start: "top 58%",
              end: "bottom 42%",
              onEnter: () => {
                gsap.set(svg, { scaleX: wp.facing });
                activatePose(wp.pose);
              },
              onEnterBack: () => {
                gsap.set(svg, { scaleX: wp.facing });
                activatePose(wp.pose);
              },
            });
          }

          return () => {
            clearWalkTimer();
            walkTl?.kill();
            idleTl?.kill();
            activePoseTl?.kill();
          };
        }
      );

      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          slot.style.display = "";

          const first = MOBILE_WAYPOINTS[0];
          const last = MOBILE_WAYPOINTS[MOBILE_WAYPOINTS.length - 1];
          const firstSection = document.querySelector(
            `section[data-scene="${first.sceneId}"]`
          );
          const lastSection = document.querySelector(
            `section[data-scene="${last.sceneId}"]`
          );
          if (!firstSection || !lastSection) return;

          // Mobile: no walk cycle, only fade & slide between scenes
          gsap.set(stage, {
            right: "auto",
            top: 0,
            left: 0,
            x: () => (first.xVw / 100) * window.innerWidth,
            y: () => (first.yVh / 100) * window.innerHeight,
            scale: first.scale,
            opacity: 0.92,
            transformOrigin: "50% 50%",
          });
          gsap.set(svg, { scaleX: 1, transformOrigin: "50% 50%" });

          const mobileTl = gsap.timeline({
            scrollTrigger: {
              trigger: firstSection,
              start: "top top",
              endTrigger: lastSection,
              end: "bottom bottom",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          });

          for (let i = 1; i < MOBILE_WAYPOINTS.length; i += 1) {
            const next = MOBILE_WAYPOINTS[i];
            mobileTl
              .to(stage, { opacity: 0.35, duration: 0.35, ease: "sine.in" })
              .to(
                stage,
                {
                  x: () => (next.xVw / 100) * window.innerWidth,
                  y: () => (next.yVh / 100) * window.innerHeight,
                  scale: next.scale,
                  opacity: 0.92,
                  duration: 0.65,
                  ease: "sine.out",
                },
                ">"
              );
          }

          activatePose(first.pose);
          for (const wp of MOBILE_WAYPOINTS) {
            const section = document.querySelector(
              `section[data-scene="${wp.sceneId}"]`
            );
            if (!section) continue;
            ScrollTrigger.create({
              trigger: section,
              start: "top 58%",
              end: "bottom 42%",
              onEnter: () => activatePose(wp.pose),
              onEnterBack: () => activatePose(wp.pose),
            });
          }

          return () => {
            activePoseTl?.kill();
          };
        }
      );
    });

    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearWalkTimer();
        walkTl?.pause();
        idleTl?.pause();
        activePoseTl?.pause();
      } else {
        idleTl?.resume();
        ScrollTrigger.refresh();
      }
    };

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize);
    document.fonts?.ready.then(() => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      cancelled = true;
      clearWalkTimer();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
      mm.revert();
      ctx.revert();
    };
  }, [skipped]);

  return null;
}
