# engrenage

## 1. `engrenage tsdown` fails with tsdown 0.23.7 on the deprecated `eager` option

- why: tsdown 0.23.7 logs "The top-level `eager` option is deprecated. Use `tsc.eager` instead." and exits 1; engrenage 0.14.1 still passes `dts.eager` (`dist/tsdown.mjs`), so Jaune pins `tsdown@0.23.1` like toolkit.
- want: engrenage passes `tsc.eager`, so libraries can take current tsdown.
- done: Jaune builds with the latest tsdown 0.23 and the pin is removed.

## 2. `engrenage sync --check` accepts `package.json` exports in an order `engrenage tsdown` rewrites

- why: with engrenage 0.14.1, reversed `exports` pass `sync --check`; the build rewrites them alphabetically. The committed order is now alphabetical, so a clean build no longer dirties `package.json`. Closest upstream: AUAUST/lib-js-engrenage#229 (canonical order, tsconfig only).
- want: sync writes or checks `exports` in the order tsdown emits.
- done: `sync --check` fails on `exports` the build would reorder.
