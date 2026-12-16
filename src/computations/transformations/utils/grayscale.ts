import { createColor } from "#color/utils/createColor.ts";
import { luminance } from "#computations/metrics/utils/luminance.ts";
import { convertCoords } from "#space/utils/convertCoords.ts";
import { srgbLinear } from "#spaces/rgb/adapters/srgbLinear.ts";
import type { Color } from "#color/types";

/**
 * The sRGB gray of the same luminance as `color`, in the space of `color`
 * and with its alpha.
 */
export function grayscale(color: Color): Color {
  const gray = luminance(color);

  return createColor(
    color.space,
    convertCoords(srgbLinear, color.space, [gray, gray, gray], [0, 0, 0]),
    color.alpha,
  );
}
