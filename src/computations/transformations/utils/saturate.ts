import { max } from "@auaust/toolkit/math";

import { createColor } from "#color/utils/createColor.ts";
import { adjustmentAmount } from "#computations/transformations/constants";
import { convertCoords } from "#space/utils/convertCoords.ts";
import { oklch } from "#spaces/oklab/adapters/oklch.ts";
import type { Color } from "#color/types";

/**
 * `color` with its OKLCH chroma scaled by `1 + amount`, never below 0, in the
 * space of `color` and with its alpha.
 */
export function saturate(
  color: Color,
  amount: number = adjustmentAmount,
): Color {
  const coords = convertCoords(color.space, oklch, color.coords, [0, 0, 0]);

  coords[1] = max(0, coords[1] * (1 + amount));

  return createColor(
    color.space,
    convertCoords(oklch, color.space, coords, coords),
    color.alpha,
  );
}
