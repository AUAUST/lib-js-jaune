import { composite } from "#computations/composite/utils/composite.ts";
import { colorMeter } from "#computations/metrics/services/colorMeter.ts";
import type { Color } from "#color/types";

/**
 * The relative luminance of `color`: its `y` in XYZ D65, 1 for white. Composites
 * `color` over `backdrop` first when given; ignores alpha otherwise.
 *
 * @see https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
 */
export function luminance(color: Color, backdrop?: Color): number {
  // @debt `lightness` repeats this optional compositing; a helper beside `flattenOnBackdrop` would own it, at the cost of one more public metrics export.
  return colorMeter.luminance(
    backdrop == null ? color : composite(color, backdrop),
  );
}
