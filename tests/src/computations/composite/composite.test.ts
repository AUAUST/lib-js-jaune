import { describe, expect, test } from "vitest";

import { convert, createColor } from "@auaust/jaune/color";
import { composite } from "@auaust/jaune/composite";
import { hsl } from "@auaust/jaune/hsl";
import { srgb, srgbLinear } from "@auaust/jaune/rgb";

import { expectCoordsClose } from "#tests/helpers/expectCoordsClose.ts";

const red = createColor(srgb, [1, 0, 0]);
const black = createColor(srgb, [0, 0, 0]);
const white = createColor(srgb, [1, 1, 1]);

const tolerance = 5e-3;

describe("composite", () => {
  test("paint a translucent source over an opaque backdrop", () => {
    const halfRed = createColor(srgb, [1, 0, 0], 0.5);
    const result = composite(halfRed, black);

    expectCoordsClose(result.coords, [0.5, 0, 0], tolerance);
    expect(result.alpha).toBe(1);

    const linear = convert(
      composite(halfRed, black, { space: srgbLinear }),
      srgb,
    );

    expect(linear.coords[0]).toBeGreaterThan(0.5);
  });

  test("keep the backdrop under a fully transparent source", () => {
    const backdrop = createColor(srgb, [0.2, 0.4, 0.6], 0.7);
    const result = composite(createColor(srgb, [1, 0, 0], 0), backdrop);

    expectCoordsClose(result.coords, backdrop.coords, tolerance);
    expect(result.alpha).toBeCloseTo(0.7);

    const empty = composite(
      createColor(srgb, [1, 0, 0], 0),
      createColor(srgb, [0, 1, 0], 0),
    );

    expect(empty.alpha).toBe(0);
    expectCoordsClose(empty.coords, [0, 0, 0], tolerance);
  });

  test("apply separable blend modes", () => {
    expectCoordsClose(
      composite(white, red, { blend: "multiply" }).coords,
      [1, 0, 0],
      tolerance,
    );

    expectCoordsClose(
      composite(black, red, { blend: "screen" }).coords,
      [1, 0, 0],
      tolerance,
    );

    expectCoordsClose(
      composite(red, red, { blend: "difference" }).coords,
      [0, 0, 0],
      tolerance,
    );
  });

  test("clip the luminosity blend into the gamut", () => {
    expectCoordsClose(
      composite(white, red, { blend: "luminosity" }).coords,
      [1, 1, 1],
      tolerance,
    );
  });

  test("clip an out-of-gamut color blend below 0 without rescaling above 1", () => {
    const source = createColor(srgb, [1.5, -0.5, 0]);
    const backdrop = createColor(srgb, [0.2, 0.2, 0.2]);

    expectCoordsClose(
      composite(source, backdrop, { blend: "color" }).coords,
      [0.6107, 0, 0.1527],
      tolerance,
    );
  });

  test("clamp an out-of-range source luminosity before clipping", () => {
    const source = createColor(srgb, [1.5, 1.5, 1.5]);

    expectCoordsClose(
      composite(source, red, { blend: "luminosity" }).coords,
      [1, 1, 1],
      tolerance,
    );
  });

  test("reject a non-RGB space", () => {
    expect(() => composite(red, black, { space: hsl })).toThrow(TypeError);
  });
});
