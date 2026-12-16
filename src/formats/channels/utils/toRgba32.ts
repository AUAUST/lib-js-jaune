import { rgba32Packer } from "#formats/channels/services/rgba32Packer.ts";
import type { Color } from "#color/types";

/**
 * `color` as `0xRRGGBBAA`, as `rgba32Encoding` encodes it, clipped to
 * the sRGB gamut.
 */
export function toRgba32(color: Color): number {
  return rgba32Packer.packColor(color);
}
