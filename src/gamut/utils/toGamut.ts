import { createColor } from "#color/utils/createColor.ts";
import { mapCoordsToGamut } from "#gamut/utils/mapCoordsToGamut.ts";
import { convertCoords } from "#space/utils/convertCoords.ts";
import type { Color } from "#color/types";
import type { ColorSpace } from "#space/ports";

/**
 * `color` converted into `space` and mapped into its gamut with the CSS Color 4
 * algorithm, keeping its alpha.
 */
export function toGamut(color: Color, space: ColorSpace = color.space): Color {
  const coords = convertCoords(color.space, space, color.coords, [0, 0, 0]);

  return createColor(
    space,
    mapCoordsToGamut(space, coords, coords),
    color.alpha,
  );
}
