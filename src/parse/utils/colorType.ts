import { isString } from "@auaust/toolkit/guard";

import { isColor } from "#color/utils/isColor.ts";
import { isRgbChannels } from "#formats/channels/utils/isRgbChannels.ts";
import { isRgbTuple } from "#formats/channels/utils/isRgbTuple.ts";
import { normalizeCss } from "#formats/css/utils/normalizeCss.ts";
import { parseCss } from "#formats/css/utils/parseCss.ts";
import { isHex } from "#formats/hex/utils/isHex.ts";
import { isNamedColor } from "#formats/named/utils/isNamedColor.ts";
import type { ColorInputType } from "#parse/types";

/**
 * The kind of color input `value` is, or `undefined` when `parseColor` does not
 * accept it. Names match case-insensitively.
 */
export function colorType(value: unknown): ColorInputType | undefined {
  if (isString(value)) {
    const normalized = normalizeCss(value);

    if (isHex(normalized)) {
      return "hex";
    }

    if (isNamedColor(normalized)) {
      return "named";
    }

    return parseCss(normalized) ? "css" : undefined;
  }

  if (isColor(value)) {
    return "color";
  }

  if (isRgbTuple(value)) {
    return "rgbTuple";
  }

  if (isRgbChannels(value)) {
    return "rgbChannels";
  }
}
