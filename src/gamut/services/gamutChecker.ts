import { freeze } from "@auaust/toolkit/object";

import { gamutEpsilon } from "#gamut/constants";
import { convertCoords } from "#space/utils/convertCoords.ts";
import type { Color } from "#color/types";
import type { ColorSpace } from "#space/ports";
import type { Coords } from "#space/types";

const converted: [number, number, number] = [0, 0, 0];
const inGamut: [number, number, number] = [0, 0, 0];

function isInUnitRange(value: number): boolean {
  return value >= -gamutEpsilon && value <= 1 + gamutEpsilon;
}

function checkCoords(space: ColorSpace, coords: Coords): boolean {
  const { gamut } = space;

  if (!gamut) {
    return true;
  }

  convertCoords(space, gamut, coords, inGamut);

  return (
    isInUnitRange(inGamut[0]) &&
    isInUnitRange(inGamut[1]) &&
    isInUnitRange(inGamut[2])
  );
}

function checkColor(color: Color, space: ColorSpace): boolean {
  return checkCoords(
    space,
    convertCoords(color.space, space, color.coords, converted),
  );
}

/**
 * Checks coordinates and colors against a gamut through scratch tuples it reuses
 * across calls, so neither allocates.
 */
export const gamutChecker = freeze({ checkCoords, checkColor });
