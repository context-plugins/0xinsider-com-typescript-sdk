import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Index of the backed outcome within the market. */
export const PickOutcomeIndex = {
  _0: 0,
  _1: 1,
} as const;
export type PickOutcomeIndex = (typeof PickOutcomeIndex)[keyof typeof PickOutcomeIndex] | (number & {});

export const pickOutcomeIndexSchema: EnumSchema<PickOutcomeIndex> =
  s.enumOf<PickOutcomeIndex>(PickOutcomeIndex);
