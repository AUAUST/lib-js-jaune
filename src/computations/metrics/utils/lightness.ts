import { composite } from "#computations/composite/utils/composite.ts";
import { colorMeter } from "#computations/metrics/services/colorMeter.ts";
import type { Color } from "#color/types";

/**
 * The perceived lightness of `color`: CIE L* divided by 100, 1 for white.
 * Composites `color` over `backdrop` first when given; ignores alpha otherwise.
 */
export function lightness(color: Color, backdrop?: Color): number {
  return colorMeter.lightness(
    backdrop == null ? color : composite(color, backdrop),
  );
}
