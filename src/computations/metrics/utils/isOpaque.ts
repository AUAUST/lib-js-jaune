import type { Color } from "#color/types";

/**
 * Whether `color` is fully opaque.
 */
export function isOpaque(color: Color): boolean {
  return color.alpha === 1;
}
