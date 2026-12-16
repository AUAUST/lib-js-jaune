import { colorMeter } from "#computations/metrics/services/colorMeter.ts";
import type { Color } from "#color/types";
import type { NamedColor } from "#formats/named/types";

/**
 * The CSS color name closest to `color`, minimizing the hypotenuse of their
 * `deltaE` and alpha difference.
 */
export function closestNamedColor(color: Color): NamedColor {
  return colorMeter.closestNamedColor(color);
}
