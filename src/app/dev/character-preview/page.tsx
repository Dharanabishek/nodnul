import { readFileSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CharacterPreviewClient } from "@/components/dev/CharacterPreviewClient";

export const metadata: Metadata = {
  title: "Character & Scene Preview (Dev)",
  robots: { index: false, follow: false },
};

/**
 * Dev-only preview page for NodNul character & scene SVGs.
 * Returns 404 in production builds.
 */
export default function CharacterPreviewPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const svgPath = path.join(process.cwd(), "public", "art", "nod-character.svg");
  const characterSvg = readFileSync(svgPath, "utf-8");

  return <CharacterPreviewClient characterSvg={characterSvg} />;
}
