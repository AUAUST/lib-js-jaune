import { clamp, hypot, pow } from "@auaust/toolkit/math";
import { freeze } from "@auaust/toolkit/object";

import {
  apcaBlackClamp,
  apcaBlackThreshold,
  apcaChannelWeights,
  apcaMainTrc,
} from "#computations/metrics/constants";
import { namedColors } from "#formats/named/constants";
import { parseNamedColor } from "#formats/named/utils/parseNamedColor.ts";
import { convertCoords } from "#space/utils/convertCoords.ts";
import { lab } from "#spaces/lab/adapters/lab.ts";
import { oklab } from "#spaces/oklab/adapters/oklab.ts";
import { deltaEOK } from "#spaces/oklab/utils/deltaEOK.ts";
import { srgb } from "#spaces/rgb/adapters/srgb.ts";
import { xyzD65 } from "#spaces/xyz/adapters/xyzD65.ts";
import type { Color } from "#color/types";
import type { NamedColor } from "#formats/named/types";

const first: [number, number, number] = [0, 0, 0];
const second: [number, number, number] = [0, 0, 0];

function lightness(color: Color): number {
  return convertCoords(color.space, lab, color.coords, first)[0] / 100;
}

function luminance(color: Color): number {
  return convertCoords(color.space, xyzD65, color.coords, first)[1];
}

function screenLuminance(color: Color): number {
  const coords = convertCoords(color.space, srgb, color.coords, first);

  let y = 0;

  for (let index = 0; index < 3; index++) {
    y += (
      apcaChannelWeights[index] * pow(clamp(coords[index], 0, 1), apcaMainTrc)
    );
  }

  return y > apcaBlackThreshold
    ? y
    : y + pow(apcaBlackThreshold - y, apcaBlackClamp);
}

function deltaE(a: Color, b: Color): number {
  return deltaEOK(
    convertCoords(a.space, oklab, a.coords, first),
    convertCoords(b.space, oklab, b.coords, second),
  );
}

function closestNamedColor(color: Color): NamedColor {
  const target = convertCoords(color.space, oklab, color.coords, first);

  let closest: NamedColor = namedColors[0];
  let smallestDistance = Infinity;

  for (const name of namedColors) {
    const named = parseNamedColor(name);

    // @debt every call converts all named colors to OKLab again; a lazily cached OKLab table would convert each once.
    const candidate = convertCoords(named.space, oklab, named.coords, second);

    const d = hypot(deltaEOK(candidate, target), named.alpha - color.alpha);

    if (d >= smallestDistance) {
      continue;
    }

    closest = name;
    smallestDistance = d;
  }

  return closest;
}

/**
 * Measures colors through scratch tuples it reuses across calls, so no
 * measure allocates.
 */
export const colorMeter = freeze({
  lightness,
  luminance,
  screenLuminance,
  deltaE,
  closestNamedColor,
});
