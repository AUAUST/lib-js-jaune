import { gamutChecker } from "#gamut/services/gamutChecker.ts";
import type { ColorSpace } from "#space/ports";
import type { Coords } from "#space/types";

/**
 * Whether `coords`, in `space`, lie within the [0, 1] cube of `space.gamut`
 * widened by `gamutEpsilon`; always true when `space` has no gamut.
 */
export function isInGamutCoords(space: ColorSpace, coords: Coords): boolean {
  return gamutChecker.checkCoords(space, coords);
}
