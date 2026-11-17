# spaces

## 1. a98-rgb, prophoto-rgb and rec2020 transfer functions are private while sRGB's are public utils

- `src/spaces/rgb/adapters/rec2020.ts:43` (marker)
- `src/spaces/rgb/adapters/rec2020.ts:17` (`toLinear`)
- `src/spaces/rgb/adapters/rec2020.ts:30` (`toEncoded`)
- `src/spaces/rgb/adapters/a98Rgb.ts:14` (`toLinear`)
- `src/spaces/rgb/adapters/a98Rgb.ts:18` (`toEncoded`)
- `src/spaces/rgb/adapters/prophotoRgb.ts:17` (`toLinear`)
- `src/spaces/rgb/adapters/prophotoRgb.ts:27` (`toEncoded`)
- `src/spaces/rgb/utils/srgbChannelToLinear.ts:15` (public, `rgb/entry.ts:10`)
- `src/spaces/rgb/utils/linearChannelToSrgb.ts:15` (public, `rgb/entry.ts:9`)

- why: each adapter owns its curve, and sRGB's curves are public; the owner and visibility differ per space.
- want: all transfer functions share one owner; choosing public utils or private helpers is a choice for planning.
- done: the adapters import the shared transfer functions with one visibility.
