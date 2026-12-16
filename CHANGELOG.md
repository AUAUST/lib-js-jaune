# @auaust/jaune

## 0.1.1

### Patch Changes

- Change the changelog to one line per change, marking each breaking change (f28500638)
- Change the `@auaust/toolkit` dependency to `^0.10.1` (fda93932f)
- Change the package's internal structure to the engrenage 0.28 conventions, leaving every export and its behavior unchanged (fda93932f)

## 0.1.0

### Minor Changes

- Change! jaune into a functional toolkit: the `Color` class is replaced by frozen `Color` records (`space`, `coords`, `alpha`) and plain functions that take and return them (cb274c398)
  - Migrate: replace `Color` instances and their methods with `toColor` or `parseColor` and the functions of the matching subpath, passing the record as their first argument
- Add color spaces linked in a conversion tree, with allocation-free coordinate conversion: XYZ (D65, D50), sRGB, linear sRGB, Display P3, A98 RGB, ProPhoto RGB, Rec. 2020, HSL, HWB, Lab, LCH, OKLab and OKLCH (cb274c398)
- Add gamut checks, clipping and CSS Color 4 gamut mapping (cb274c398)
- Add parsing and serialization of HEX, CSS named colors, CSS Color 4 strings, 8-bit channel objects and tuples, and packed `0xRRGGBBAA` numbers, `toColor` throwing on invalid input and `parseColor` returning `undefined` (cb274c398)
- Add metrics: WCAG and APCA contrast, delta E, luminance and closest named color (cb274c398)
- Add compositing with every CSS blend mode, mixing, averages, gradients, random colors and transformations, OKLCH lightness and chroma adjustments included (cb274c398)
- Add a subpath per area (`@auaust/jaune/color`, `/space`, `/rgb`, `/oklab`, `/css`, `/metrics`, `/mix`…), every name also exported from the root (cb274c398)
- Change! the package to ship ES modules only (cb274c398)
  - Migrate: load jaune with `import` instead of `require`
- Change! the required Node.js version to 22 or later (cb274c398)
  - Migrate: run on Node.js 22 or later
- Change the dependency on `@auaust/primitive-kit` to `@auaust/toolkit` (cb274c398)

## 0.0.5

### Patch Changes

- Add `Color.toInvert()` and the `invert()` util (2d96017f5)

## 0.0.4

### Patch Changes

- Fix static methods of `Color` failing when called unbound, by referring to `Color` instead of `this` (87827d10b)

## 0.0.3

### Patch Changes

- Fix `brightness()` returning a value 100 times too large for colors close to black (725a14153)

## 0.0.2

### Patch Changes

- Add random color generation, from preset values or ranges (955d4e521)

## 0.0.1

### Patch Changes

- Add the `Color` class with the basics to work with colors in JavaScript, focused on UI and CSS usage (43b7db0ac)
