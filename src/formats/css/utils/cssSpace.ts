import { lab } from "#spaces/lab/adapters/lab.ts";
import { lch } from "#spaces/lab/adapters/lch.ts";
import { oklab } from "#spaces/oklab/adapters/oklab.ts";
import { oklch } from "#spaces/oklab/adapters/oklch.ts";
import { a98Rgb } from "#spaces/rgb/adapters/a98Rgb.ts";
import { displayP3 } from "#spaces/rgb/adapters/displayP3.ts";
import { prophotoRgb } from "#spaces/rgb/adapters/prophotoRgb.ts";
import { rec2020 } from "#spaces/rgb/adapters/rec2020.ts";
import { srgb } from "#spaces/rgb/adapters/srgb.ts";
import { srgbLinear } from "#spaces/rgb/adapters/srgbLinear.ts";
import { xyzD50 } from "#spaces/xyz/adapters/xyzD50.ts";
import { xyzD65 } from "#spaces/xyz/adapters/xyzD65.ts";
import type { CssNotation } from "#formats/css/types";
import type { ColorSpace } from "#space/ports";

function byId(spaces: readonly ColorSpace[]): ReadonlyMap<string, ColorSpace> {
  return new Map(spaces.map((space) => [space.id, space] as const));
}

const tables: Readonly<Record<CssNotation, ReadonlyMap<string, ColorSpace>>> = {
  color: new Map([
    ...byId([
      srgb,
      srgbLinear,
      displayP3,
      a98Rgb,
      prophotoRgb,
      rec2020,
      xyzD50,
      xyzD65,
    ]),
    ["xyz", xyzD65],
  ]),
  function: byId([lab, lch, oklab, oklch]),
};

/**
 * The built-in space a CSS identifier names, matched case-insensitively: by
 * default a `color()` identifier, or with `notation` `"function"` the name
 * of a function of plain-number channels (`lab`, `lch`, `oklab`, `oklch`);
 * `undefined` when it names none.
 */
export function cssSpace(
  id: string,
  notation: CssNotation = "color",
): ColorSpace | undefined {
  return tables[notation].get(id.toLowerCase());
}
