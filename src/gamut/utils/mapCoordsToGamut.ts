import { gamutMapper } from "#gamut/services/gamutMapper.ts";
import type { ColorSpace } from "#space/ports";
import type { Coords } from "#space/types";

/**
 * Maps `coords`, in `space`, into `space.gamut` with the CSS Color 4 binary
 * search on OKLCH chroma, written to `out` in `space`, and returns `out`. OKLCH
 * lightness at or above 1 gives white, at or below 0 black. Copies `coords` when
 * in gamut or when `space` has no gamut; `out` may be `coords`.
 */
export function mapCoordsToGamut(
  space: ColorSpace,
  coords: Coords,
  out: [number, number, number],
): [number, number, number] {
  return gamutMapper.map(space, coords, out);
}
