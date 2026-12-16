import { round } from "@auaust/toolkit/math";
import { freeze } from "@auaust/toolkit/object";

import { rgbChannelMax } from "#formats/channels/constants";
import { clipCoordsToGamut } from "#gamut/utils/clipCoordsToGamut.ts";
import { convertCoords } from "#space/utils/convertCoords.ts";
import { srgb } from "#spaces/rgb/adapters/srgb.ts";
import type { Color } from "#color/types";
import type { Coords } from "#space/types";

const converted: [number, number, number] = [0, 0, 0];
const clipped: [number, number, number] = [0, 0, 0];

function toByte(value: number): number {
  return round(value * rgbChannelMax);
}

function pack(coords: Coords, alpha: number): number {
  const [r, g, b] = clipCoordsToGamut(srgb, coords, clipped);

  return (
    ((toByte(r) << 24) |
      (toByte(g) << 16) |
      (toByte(b) << 8) |
      toByte(alpha)) >>>
    0
  );
}

function packColor(color: Color): number {
  return pack(
    convertCoords(color.space, srgb, color.coords, converted),
    color.alpha,
  );
}

/**
 * Packs `srgb` coordinates and colors as `0xRRGGBBAA` through scratch tuples it
 * reuses across calls, so neither allocates.
 */
export const rgba32Packer = freeze({ pack, packColor });
