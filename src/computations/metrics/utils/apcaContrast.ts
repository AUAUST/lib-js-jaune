import { abs, pow } from "@auaust/toolkit/math";

import {
  apcaLowClip,
  apcaMinimumLuminanceDelta,
  apcaNormalBackground,
  apcaNormalText,
  apcaOffsetBlackOnWhite,
  apcaOffsetWhiteOnBlack,
  apcaReverseBackground,
  apcaReverseText,
  apcaScaleBlackOnWhite,
  apcaScaleWhiteOnBlack,
} from "#computations/metrics/constants";
import { colorMeter } from "#computations/metrics/services/colorMeter.ts";
import { flattenOnBackdrop } from "#computations/metrics/utils/flattenOnBackdrop.ts";
import type { Color } from "#color/types";

/**
 * The APCA-W3 0.0.98G-4g lightness contrast `Lc` of `text` on `background`,
 * after `background` is composited over `backdrop`, opaque white by default, and
 * `text` over the result: positive for dark text on a light background, negative
 * for the reverse, 0 below the low clip.
 *
 * @see https://github.com/Myndex/apca-w3
 */
export function apcaContrast(
  text: Color,
  background: Color,
  backdrop?: Color,
): number {
  const [
    flatText,
    flatBackground,
  ] = flattenOnBackdrop(text, background, backdrop);

  const textY = colorMeter.screenLuminance(flatText);
  const backgroundY = colorMeter.screenLuminance(flatBackground);

  if (abs(backgroundY - textY) < apcaMinimumLuminanceDelta) {
    return 0;
  }

  if (backgroundY > textY) {
    const sapc = (
      (pow(backgroundY, apcaNormalBackground) - pow(textY, apcaNormalText)) *
      apcaScaleBlackOnWhite
    );

    return sapc < apcaLowClip ? 0 : (sapc - apcaOffsetBlackOnWhite) * 100;
  }

  const sapc = (
    (pow(backgroundY, apcaReverseBackground) - pow(textY, apcaReverseText)) *
    apcaScaleWhiteOnBlack
  );

  return sapc > -apcaLowClip ? 0 : (sapc + apcaOffsetWhiteOnBlack) * 100;
}
