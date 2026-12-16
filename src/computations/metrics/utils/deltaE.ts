import { colorMeter } from "#computations/metrics/services/colorMeter.ts";
import type { Color } from "#color/types";

/**
 * The perceptual difference between two colors, Delta E OK: about 1 between
 * white and black. Ignores alpha.
 */
export function deltaE(a: Color, b: Color): number {
  return colorMeter.deltaE(a, b);
}
