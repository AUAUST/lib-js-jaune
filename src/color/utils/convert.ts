import { createColor } from "#color/utils/createColor.ts";
import { convertCoords } from "#space/utils/convertCoords.ts";
import type { Color } from "#color/types";
import type { ColorSpace } from "#space/ports";

/**
 * `color` itself when already in `space`, otherwise a new record converted into
 * `space` with the same alpha.
 */
export function convert(color: Color, space: ColorSpace): Color {
  if (color.space === space) {
    return color;
  }

  return createColor(
    space,
    convertCoords(color.space, space, color.coords, [0, 0, 0]),
    color.alpha,
  );
}
