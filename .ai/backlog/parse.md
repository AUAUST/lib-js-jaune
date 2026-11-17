# parse

## 1. isColorInput narrows uppercase names to ColorInput though NamedColor lists lowercase names only

- `src/parse/utils/isColorInput.ts:4` (marker)
- `src/parse/utils/colorType.ts:18` (case-insensitive normalization)
- `src/parse/types/ColorInputMap.ts:17` (`named: NamedColor`)
- `src/formats/named/types/NamedColor.ts:8`

- why: runtime matching follows CSS, where names are ASCII case-insensitive; the type does not.
- want: a policy choice for planning: keep case-insensitive matching and state it in the type, or make matching case-sensitive.
- done: the type and the matcher agree.
