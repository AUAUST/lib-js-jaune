import { memoize } from "@auaust/toolkit/function";

import { parseHex } from "#formats/hex/utils/parseHex.ts";
import { namedColorsMap } from "#formats/named/constants";
import { isNamedColor } from "#formats/named/utils/isNamedColor.ts";
import type { Color } from "#color/types";
import type { NamedColor } from "#formats/named/types";

const toRecord = memoize((name: NamedColor): Color => {
  const color = parseHex(namedColorsMap[name]);

  if (!color) {
    throw new TypeError(`Named color "${name}" maps to an invalid HEX string.`);
  }

  return color;
});

/**
 * The cached `srgb` color of a CSS color name, matched case-insensitively, or
 * `undefined` when `name` is not one.
 */
export function parseNamedColor(name: NamedColor): Color;
export function parseNamedColor(name: string): Color | undefined;
export function parseNamedColor(name: string): Color | undefined {
  const lowercased = name.toLowerCase();

  return isNamedColor(lowercased) ? toRecord(lowercased) : undefined;
}
