import { createColor } from "#color/utils/createColor.ts";
import { convertCoords } from "#space/utils/convertCoords.ts";
import { srgb } from "#spaces/rgb/adapters/srgb.ts";
import type { Color } from "#color/types";

/**
 * `color` with each sRGB channel inverted, in the space of `color` and
 * with its alpha.
 */
export function invert(color: Color): Color {
  const coords = convertCoords(color.space, srgb, color.coords, [0, 0, 0]);

  coords[0] = 1 - coords[0];
  coords[1] = 1 - coords[1];
  coords[2] = 1 - coords[2];

  return createColor(
    color.space,
    convertCoords(srgb, color.space, coords, coords),
    color.alpha,
  );
}
