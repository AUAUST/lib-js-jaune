import { cache } from "@auaust/toolkit/function";
import { freeze } from "@auaust/toolkit/object";

import { createColor } from "#color/utils/createColor.ts";
import type { ColorEncoding } from "#color/ports";
import type { Color } from "#color/types";
import type { ColorSpace } from "#space/ports";

const encodings = cache((space: ColorSpace): ColorEncoding<Color> => {
  const encoding: ColorEncoding<Color> = {
    space,
    encode: (coords, alpha) => createColor(space, coords, alpha),
  };

  return freeze(encoding);
});

/**
 * The encoding yielding `Color` records in `space`; the same frozen encoding for
 * every call with one space.
 */
export function colorEncoding(space: ColorSpace): ColorEncoding<Color> {
  return encodings(space);
}
