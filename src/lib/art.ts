import { readFileSync } from "node:fs";
import path from "node:path";

const ART_DIR = path.join(process.cwd(), "public", "art");

/**
 * Reads an SVG file from /public/art/ on the server and injects optional
 * classes and preserveAspectRatio onto the root <svg> without altering IDs.
 */
export function loadInlineArt(
  relativePublicPath: string,
  options?: { className?: string; preserveAspectRatio?: string }
): string {
  const filename = path.basename(relativePublicPath);
  const fullPath = path.join(ART_DIR, filename);
  let raw = readFileSync(fullPath, "utf8").trim();

  const attrs: string[] = [];
  if (options?.className) {
    attrs.push(`class="${options.className}"`);
  }
  if (options?.preserveAspectRatio) {
    attrs.push(`preserveAspectRatio="${options.preserveAspectRatio}"`);
  }

  if (attrs.length > 0) {
    raw = raw.replace(/<svg\b/, `<svg ${attrs.join(" ")}`);
  }

  return raw;
}
