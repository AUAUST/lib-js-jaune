import { memoize } from "@auaust/toolkit/function";
import { freeze } from "@auaust/toolkit/object";

import { namedColors } from "#formats/named/constants";
import { isNamedColor } from "#formats/named/utils/isNamedColor.ts";
import { namedColorToHex } from "#formats/named/utils/namedColorToHex.ts";
import type { NamedColor } from "#formats/named/types";

const aliasesOf = memoize((name: NamedColor): readonly NamedColor[] => {
  const targetHex = namedColorToHex(name);

  return freeze(
    namedColors.filter((candidate) => {
      return namedColorToHex(candidate) === targetHex;
    }),
  );
});

/**
 * Returns all the aliases of a named color, matched case-insensitively, including
 * the name itself, or an empty list when it is not a named color.
 */
export function namedColorAliases(name: NamedColor): readonly NamedColor[] {
  const lowercased = name.toLowerCase();

  if (!isNamedColor(lowercased)) {
    return [];
  }

  return aliasesOf(lowercased);
}
