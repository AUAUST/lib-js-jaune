# space

## 1. ColorSpace lets hueIndex, isAchromatic and channels disagree; only createSpace enforces them

- `src/space/ports/ColorSpace.ts:46` (marker)
- `src/space/ports/ColorSpace.ts:20` (`hueIndex`)
- `src/space/ports/ColorSpace.ts:51` (`isAchromatic?`)
- `src/space/utils/createSpace.ts:32` (enforcement)
- `src/space/utils/createPolarSpace.ts:58` (`isAchromatic` per polar space)
- `src/computations/mix/utils/average.ts:91` (`?.` guard)
- `src/computations/mix/utils/interpolateCoords.ts:82` (`?.` guards)

- why: consumers read this port and still guard `isAchromatic` with `?.`; only the factory checks the pairing.
- want: a design choice for planning: encode the pairing in the type so consumers need no guard.
- done: the type guarantees the pairing and the consumer guards are gone.
