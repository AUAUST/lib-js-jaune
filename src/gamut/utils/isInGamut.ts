import { isInGamutCoords } from "#gamut/utils/isInGamutCoords.ts";
import { convertCoords } from "#space/utils/convertCoords.ts";
import type { Color } from "#color/types";
import type { ColorSpace } from "#space/ports";

const scratch: [number, number, number] = [0, 0, 0];

/**
 * Whether `color`, converted into `space`, lies within the gamut of `space`;
 * always true when `space` has no gamut.
 */
export function isInGamut(
  color: Color,
  space: ColorSpace = color.space,
): boolean {
  return isInGamutCoords(
    space,
    convertCoords(color.space, space, color.coords, scratch),
  );
}
