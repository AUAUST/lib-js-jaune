import type { Color } from "#color/types";
import type { RgbChannels, RgbTuple } from "#formats/channels/types";
import type { Hex } from "#formats/hex/types";
import type { NamedColor } from "#formats/named/types";

/**
 * Each kind of input `parseColor` accepts, with its shape.
 */
export interface ColorInputMap {
  color: Color;
  /**
   * Any CSS Color 4 string `parseCss` accepts.
   */
  css: string;
  hex: Hex;
  named: NamedColor;
  rgbChannels: RgbChannels;
  rgbTuple: RgbTuple;
}
