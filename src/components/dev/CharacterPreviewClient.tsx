"use client";

import { useEffect, useRef, useState } from "react";
import {
  CHARACTER_FILE,
  CHARACTER_LIMB_IDS,
  CHARACTER_PART_IDS,
  CHARACTER_POSE_LIST,
  SCENE_FILES,
  type CharacterLimbId,
  type CharacterPoseId,
} from "@/lib/character-ids";

interface CharacterPreviewClientProps {
  characterSvg: string;
}

type LimbAngles = Record<CharacterLimbId, number>;

const INITIAL_ANGLES: LimbAngles = {
  [CHARACTER_PART_IDS.armLeft]: 0,
  [CHARACTER_PART_IDS.armRight]: 0,
  [CHARACTER_PART_IDS.legLeft]: 0,
  [CHARACTER_PART_IDS.legRight]: 0,
};

const LIMB_LABELS: Record<CharacterLimbId, string> = {
  [CHARACTER_PART_IDS.armLeft]: "Left arm (back)",
  [CHARACTER_PART_IDS.armRight]: "Right arm (front)",
  [CHARACTER_PART_IDS.legLeft]: "Left leg (back)",
  [CHARACTER_PART_IDS.legRight]: "Right leg (front)",
};

/**
 * Dev-only interactive preview for NodNul's character SVG and five scene SVGs.
 * TODO: Remove or keep gated to development once GSAP scenes are wired up.
 */
export function CharacterPreviewClient({
  characterSvg,
}: CharacterPreviewClientProps) {
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const pivotsRef = useRef<Partial<Record<CharacterLimbId, { x: number; y: number }>>>({});

  const [angles, setAngles] = useState<LimbAngles>(INITIAL_ANGLES);
  const [activePose, setActivePose] = useState<CharacterPoseId | "standing">("standing");

  // Compute top-center joint pivot from each limb's standing bounding box once on mount.
  useEffect(() => {
    const container = svgContainerRef.current;
    if (!container) return;

    for (const limbId of CHARACTER_LIMB_IDS) {
      const el = container.querySelector<SVGGElement>(`#${limbId}`);
      if (!el) continue;
      el.removeAttribute("transform");
      const box = el.getBBox();
      pivotsRef.current[limbId] = {
        x: box.x + box.width / 2,
        y: box.y,
      };
    }
  }, [characterSvg]);

  // Apply limb rotations around each limb's top-center joint.
  useEffect(() => {
    const container = svgContainerRef.current;
    if (!container) return;

    for (const limbId of CHARACTER_LIMB_IDS) {
      const el = container.querySelector<SVGGElement>(`#${limbId}`);
      const pivot = pivotsRef.current[limbId];
      if (!el || !pivot) continue;
      const angle = angles[limbId];
      if (angle === 0) {
        el.removeAttribute("transform");
      } else {
        el.setAttribute("transform", `rotate(${angle} ${pivot.x} ${pivot.y})`);
      }
    }
  }, [angles]);

  // Toggle right arm and hidden gesture groups based on active pose.
  useEffect(() => {
    const container = svgContainerRef.current;
    if (!container) return;

    const rightArm = container.querySelector<SVGGElement>(
      `#${CHARACTER_PART_IDS.armRight}`
    );
    if (rightArm) {
      rightArm.style.display = activePose === "standing" ? "" : "none";
    }

    for (const pose of CHARACTER_POSE_LIST) {
      const group = container.querySelector<SVGGElement>(`#${pose.id}`);
      if (!group) continue;
      group.style.display = activePose === pose.id ? "inline" : "none";
    }
  }, [activePose]);

  const setLimbAngle = (id: CharacterLimbId, value: number) => {
    setAngles((prev) => ({ ...prev, [id]: value }));
  };

  const resetAll = () => {
    setAngles(INITIAL_ANGLES);
    setActivePose("standing");
  };

  return (
    <div className="mx-auto max-w-[84rem] px-5 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-6">
        <div>
          <span className="inline-block rounded-full bg-[#F6F1FA] px-3 py-1 text-xs font-semibold text-[#4C2365]">
            Dev only
          </span>
          <h1 className="mt-2 text-2xl font-bold text-[#1B1B22]">
            NodNul Character &amp; Scene Preview
          </h1>
          <p className="mt-1 text-sm text-[#6B6B78]">
            Inspect limb joints (-25° to +25°), hidden gesture groups, and scene artboards.
          </p>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-[#1B1B22] hover:bg-gray-50"
        >
          Reset pose &amp; angles
        </button>
      </div>

      {/* Character Inspector */}
      <section className="grid gap-8 lg:grid-cols-[360px_1fr]">
        <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-[#F6F1FA]/50 p-6">
          <div
            ref={svgContainerRef}
            data-testid="character-svg-host"
            className="w-full max-w-[300px] [&>svg]:h-auto [&>svg]:w-full"
            dangerouslySetInnerHTML={{ __html: characterSvg }}
          />
          <p className="mt-3 text-xs text-[#6B6B78]">
            Source:{" "}
            <a
              href={CHARACTER_FILE}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              {CHARACTER_FILE}
            </a>
          </p>
        </div>

        <div className="space-y-8 rounded-2xl border border-gray-200 bg-white p-6">
          {/* Pose Switcher */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[#6B6B78]">
              Pose Switcher
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActivePose("standing")}
                aria-pressed={activePose === "standing"}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  activePose === "standing"
                    ? "bg-[#4C2365] text-white"
                    : "bg-[#F6F1FA] text-[#1B1B22] hover:bg-[#4C2365]/10"
                }`}
              >
                Standing
              </button>
              {CHARACTER_POSE_LIST.map((pose) => (
                <button
                  key={pose.id}
                  type="button"
                  onClick={() => setActivePose(pose.id)}
                  aria-pressed={activePose === pose.id}
                  data-pose-id={pose.id}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                    activePose === pose.id
                      ? "bg-[#4C2365] text-white"
                      : "bg-[#F6F1FA] text-[#1B1B22] hover:bg-[#4C2365]/10"
                  }`}
                >
                  {pose.label}
                </button>
              ))}
            </div>
          </div>

          {/* Limb Rotation Sliders */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[#6B6B78]">
              Limb Rotations (Top-Center Joint)
            </h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {CHARACTER_LIMB_IDS.map((limbId) => (
                <div
                  key={limbId}
                  className="rounded-xl border border-gray-200 p-4"
                >
                  <div className="flex items-center justify-between text-sm font-medium text-[#1B1B22]">
                    <label htmlFor={`slider-${limbId}`}>
                      {LIMB_LABELS[limbId]}
                    </label>
                    <span className="tabular-nums text-[#4C2365]">
                      {angles[limbId]}°
                    </span>
                  </div>
                  <input
                    id={`slider-${limbId}`}
                    type="range"
                    min={-25}
                    max={25}
                    step={1}
                    value={angles[limbId]}
                    onChange={(e) =>
                      setLimbAngle(limbId, Number(e.target.value))
                    }
                    className="mt-3 w-full accent-[#4C2365]"
                  />
                  <div className="mt-2 flex gap-2">
                    {[-25, 0, 25].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setLimbAngle(limbId, preset)}
                        className="rounded border border-gray-200 px-2 py-0.5 text-xs text-[#6B6B78] hover:border-[#4C2365] hover:text-[#4C2365]"
                      >
                        {preset > 0 ? `+${preset}°` : `${preset}°`}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scene Gallery */}
      <section className="mt-12">
        <h2 className="text-xl font-bold text-[#1B1B22]">
          Scene Backgrounds (1920 × 1080)
        </h2>
        <p className="mt-1 text-sm text-[#6B6B78]">
          Left half kept open for headline copy; focal illustrations sit on the right.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {SCENE_FILES.map((scene) => (
            <div
              key={scene.id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            >
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                <span className="font-semibold text-[#1B1B22]">
                  {scene.label}
                </span>
                <a
                  href={scene.path}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-[#4C2365] underline"
                >
                  {scene.path}
                </a>
              </div>
              <div className="bg-[#F6F1FA]/30 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={scene.path}
                  alt={`${scene.label} scene background`}
                  className="aspect-video w-full rounded-lg border border-gray-200 object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
