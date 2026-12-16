import { expect } from "vitest";

import { convert, type Color } from "@auaust/jaune/color";

import { expectCoordsClose } from "#tests/helpers/expectCoordsClose.ts";

/**
 * Asserts `actual` matches `expected` converted to `actual`'s space, each
 * coordinate and the alpha within `tolerance`.
 */
export function expectSameColor(
  actual: Color,
  expected: Color,
  tolerance: number,
): void {
  expectCoordsClose(
    actual.coords,
    convert(expected, actual.space).coords,
    tolerance,
  );

  expect(Math.abs(actual.alpha - expected.alpha)).toBeLessThanOrEqual(
    tolerance,
  );
}
