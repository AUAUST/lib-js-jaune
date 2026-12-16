import { freeze } from "@auaust/toolkit/object";

import { createColor } from "#color/utils/createColor.ts";
import { composite } from "#computations/composite/utils/composite.ts";
import { srgb } from "#spaces/rgb/adapters/srgb.ts";
import type { Color } from "#color/types";

const contrastBackdrop = createColor(srgb, [1, 1, 1], 1);

/**
 * `background` composited over `backdrop`, opaque white by default, then
 * `foreground` composited over the result, as a frozen pair.
 */
export function flattenOnBackdrop(
  foreground: Color,
  background: Color,
  backdrop: Color = contrastBackdrop,
): readonly [foreground: Color, background: Color] {
  const flatBackground = composite(background, backdrop);

  return freeze([
    composite(foreground, flatBackground),
    flatBackground,
  ] as const);
}
