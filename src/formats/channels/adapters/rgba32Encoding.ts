import { freeze } from "@auaust/toolkit/object";

import { rgba32Packer } from "#formats/channels/services/rgba32Packer.ts";
import { srgb } from "#spaces/rgb/adapters/srgb.ts";
import type { ColorEncoding } from "#color/ports";

const encoding: ColorEncoding<number> = {
  space: srgb,
  encode: (coords, alpha) => rgba32Packer.pack(coords, alpha),
};

/**
 * Encodes `srgb` coordinates as `0xRRGGBBAA`, an unsigned 32-bit number, clipping
 * channels to the gamut instead of mapping them.
 */
export const rgba32Encoding = freeze(encoding);
