import { clamp } from "@auaust/toolkit/math";
import { freeze } from "@auaust/toolkit/object";

import { gamutJnd, gamutMinDeltaE } from "#gamut/constants";
import { isInGamutCoords } from "#gamut/utils/isInGamutCoords.ts";
import { convertCoords } from "#space/utils/convertCoords.ts";
import { oklab } from "#spaces/oklab/adapters/oklab.ts";
import { oklch } from "#spaces/oklab/adapters/oklch.ts";
import { deltaEOK } from "#spaces/oklab/utils/deltaEOK.ts";
import type { ColorSpace } from "#space/ports";
import type { Coords } from "#space/types";

const white: Coords = [1, 0, 0];
const black: Coords = [0, 0, 0];
const scratch: [number, number, number] = [0, 0, 0];
const current: [number, number, number] = [0, 0, 0];
const currentLab: [number, number, number] = [0, 0, 0];
const candidate: [number, number, number] = [0, 0, 0];
const clipped: [number, number, number] = [0, 0, 0];
const clippedLab: [number, number, number] = [0, 0, 0];

function clip(
  space: ColorSpace,
  coords: Coords,
  out: [number, number, number],
): [number, number, number] {
  const { gamut } = space;

  if (!gamut) {
    return convertCoords(space, space, coords, out);
  }

  convertCoords(space, gamut, coords, scratch);
  scratch[0] = clamp(scratch[0], 0, 1);
  scratch[1] = clamp(scratch[1], 0, 1);
  scratch[2] = clamp(scratch[2], 0, 1);

  return convertCoords(gamut, space, scratch, out);
}

function isCurrentInGamut(gamut: ColorSpace): boolean {
  return isInGamutCoords(
    gamut,
    convertCoords(oklch, gamut, current, candidate),
  );
}

function clipCurrent(gamut: ColorSpace): number {
  convertCoords(oklch, gamut, current, clipped);
  clip(gamut, clipped, clipped);
  convertCoords(gamut, oklab, clipped, clippedLab);
  convertCoords(oklch, oklab, current, currentLab);

  return deltaEOK(clippedLab, currentLab);
}

function map(
  space: ColorSpace,
  coords: Coords,
  out: [number, number, number],
): [number, number, number] {
  const { gamut } = space;

  if (!gamut) {
    return convertCoords(space, space, coords, out);
  }

  convertCoords(space, oklch, coords, current);

  if (current[0] >= 1) {
    return convertCoords(oklab, space, white, out);
  }

  if (current[0] <= 0) {
    return convertCoords(oklab, space, black, out);
  }

  if (isInGamutCoords(space, coords)) {
    return convertCoords(space, space, coords, out);
  }

  if (clipCurrent(gamut) < gamutJnd) {
    return convertCoords(gamut, space, clipped, out);
  }

  let min = 0;
  let max = current[1];
  let isMinInGamut = true;

  while (max - min > gamutMinDeltaE) {
    const chroma = (min + max) / 2;

    current[1] = chroma;

    if (isMinInGamut && isCurrentInGamut(gamut)) {
      min = chroma;

      continue;
    }

    const deltaE = clipCurrent(gamut);

    if (deltaE >= gamutJnd) {
      max = chroma;
    } else if (gamutJnd - deltaE < gamutMinDeltaE) {
      break;
    } else {
      isMinInGamut = false;
      min = chroma;
    }
  }

  return convertCoords(gamut, space, clipped, out);
}

/**
 * Clips and maps coordinates into gamut through scratch tuples it reuses across
 * calls, so neither allocates.
 */
export const gamutMapper = freeze({ clip, map });
