import { gamutChecker } from "#gamut/services/gamutChecker.ts";
import type { Color } from "#color/types";
import type { ColorSpace } from "#space/ports";

/**
 * Whether `color`, converted into `space`, lies within the gamut of `space`;
 * always true when `space` has no gamut.
 */
export function isInGamut(
  color: Color,
  space: ColorSpace = color.space,
): boolean {
  return gamutChecker.checkColor(color, space);
}
