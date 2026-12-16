import { isOpaque } from "#computations/metrics/utils/isOpaque.ts";
import type { Color } from "#color/types";

/**
 * Whether `color` is at least partially transparent.
 */
export function isTranslucent(color: Color): boolean {
  return !isOpaque(color);
}
