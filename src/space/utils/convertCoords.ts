import { cache } from "@auaust/toolkit/function";
import { freeze } from "@auaust/toolkit/object";

import type { ColorSpace } from "#space/ports";
import type { Coords } from "#space/types";

function ancestry(space: ColorSpace): ColorSpace[] {
  const chain: ColorSpace[] = [];

  for (
    let current: ColorSpace | undefined = space;
    current;
    current = current.base
  ) {
    chain.push(current);
  }

  return chain;
}

function findPath(from: ColorSpace, to: ColorSpace): readonly ColorSpace[] {
  const fromChain = ancestry(from);
  const toChain = ancestry(to);
  const toCommon = toChain.findIndex((space) => fromChain.includes(space));

  if (toCommon === -1) {
    throw new TypeError(
      `Cannot convert from "${from.id}" to "${to.id}": the spaces share no root.`,
    );
  }

  const fromCommon = fromChain.indexOf(toChain[toCommon]);

  return freeze([
    ...fromChain.slice(0, fromCommon + 1),
    ...toChain.slice(0, toCommon).toReversed(),
  ]);
}

const pathsFrom = cache((from: ColorSpace) => {
  return cache((to: ColorSpace) => findPath(from, to));
});

/**
 * Converts `coords` from the `from` space into the `to` space, written to
 * `out`, and returns `out`. Walks up to the closest common ancestor, then down.
 * `out` may be `coords`. Spaces compare by identity; allocates nothing once the
 * pair's path is cached.
 *
 * @throws {TypeError} when the spaces share no root.
 */
export function convertCoords(
  from: ColorSpace,
  to: ColorSpace,
  coords: Coords,
  out: [number, number, number],
): [number, number, number] {
  const path = pathsFrom(from)(to);

  out[0] = coords[0];
  out[1] = coords[1];
  out[2] = coords[2];

  for (let index = 1; index < path.length; index++) {
    const previous = path[index - 1];
    const next = path[index];

    if (previous.base === next) {
      previous.toBase(out, out);
    } else {
      next.fromBase(out, out);
    }
  }

  return out;
}
