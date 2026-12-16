import { gamutMapper } from "#gamut/services/gamutMapper.ts";
import type { ColorSpace } from "#space/ports";
import type { Coords } from "#space/types";

/**
 * Clamps each channel of `coords`, in `space`, to [0, 1] in `space.gamut`,
 * written to `out` in `space`, and returns `out`. Copies `coords` when `space`
 * has no gamut; `out` may be `coords`.
 */
export function clipCoordsToGamut(
  space: ColorSpace,
  coords: Coords,
  out: [number, number, number],
): [number, number, number] {
  return gamutMapper.clip(space, coords, out);
}
