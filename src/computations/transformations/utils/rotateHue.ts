import { createColor } from "#color/utils/createColor.ts";
import { convertCoords } from "#space/utils/convertCoords.ts";
import { normalizeHue } from "#space/utils/normalizeHue.ts";
import { hsl } from "#spaces/hsl/adapters/hsl.ts";
import type { Color } from "#color/types";

/**
 * `color` with its HSL hue rotated by `degrees`, negative degrees rotating
 * backwards, in the space of `color` and with its alpha.
 */
export function rotateHue(color: Color, degrees: number): Color {
  const coords = convertCoords(color.space, hsl, color.coords, [0, 0, 0]);

  coords[0] = normalizeHue(coords[0] + degrees);

  return createColor(
    color.space,
    convertCoords(hsl, color.space, coords, coords),
    color.alpha,
  );
}
