# computations

## 1. softLight's stated NaN cause does not hold; negative backdrops reach it unclamped

- `src/computations/composite/utils/blendCoords.ts:23` (marker)
- `src/computations/composite/utils/blendCoords.ts:31` (`sqrt` site)

- why: `sqrt` runs only for `backdrop > 0.25`; negative backdrops take the polynomial branch. `createColor` rejects only non-finite coords, so an out-of-range soft-light channel is stored unclamped. Needs verification.
- want: a test pins the soft-light output range for negative and above-1 backdrops; clamp or document the input contract.
- done: the output range matches the contract and the marker names the verified cause.

## 2. closestNamedColor converts every named color to OKLab on each call

- `src/computations/metrics/utils/closestNamedColor.ts:27` (marker)
- `src/computations/metrics/utils/closestNamedColor.ts:25` (`parseNamedColor` per call)
- `src/formats/named/utils/parseNamedColor.ts:12` (`parseHex` per call)

- why: each call re-parses and re-converts the whole named-color list; `namedColorAliases.ts` already caches per name.
- want: a lazily built OKLab table of named colors, cached like `namedColorAliases`.
- done: each named color converts once per process.

## 3. luminance and lightness repeat the optional-backdrop compositing

- `src/computations/metrics/utils/luminance.ts:15` (marker)
- `src/computations/metrics/utils/lightness.ts:13`

- why: both repeat `backdrop == null ? color : composite(color, backdrop)` beside `flattenOnBackdrop`. Set aside before as a new public export for one expression (`.ai/discarded.md`).
- want: one helper owns the optional compositing; whether it is public is a choice for planning.
- done: both metrics call the helper.

## 4. lighten, darken, saturate, desaturate and rotateHue repeat the convert-adjust-convert-back round trip

- `src/computations/transformations/utils/desaturate.ts:17` (marker)
- `src/computations/transformations/utils/lighten.ts:17`
- `src/computations/transformations/utils/darken.ts:14`
- `src/computations/transformations/utils/saturate.ts:17`
- `src/computations/transformations/utils/rotateHue.ts:12` (round trip through `hsl`, not `oklch`)

- why: each function converts to a polar space, adjusts one channel, and converts back.
- want: one channel-adjustment helper takes the adjusted space and the change.
- done: the five functions call the helper.
