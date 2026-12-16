import type { ChannelRange } from "#computations/random/types/ChannelRange.ts";
import type { ChannelRanges } from "#computations/random/types/ChannelRanges.ts";
import type { ColorSpace } from "#space/ports";

/**
 * How `randomColor` draws a color.
 */
export interface RandomColorOptions {
  /**
   * The space coordinates are drawn in.
   */
  readonly space?: ColorSpace | undefined;
  /**
   * The range of each coordinate.
   */
  readonly ranges?: ChannelRanges | undefined;
  /**
   * The range of the alpha.
   */
  readonly alpha?: ChannelRange | undefined;
}
