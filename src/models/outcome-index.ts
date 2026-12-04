import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OutcomeIndex = {
  _0: 0,
  _1: 1,
} as const;
export type OutcomeIndex = (typeof OutcomeIndex)[keyof typeof OutcomeIndex] | (number & {});

export const outcomeIndexSchema: EnumSchema<OutcomeIndex> = s.enumOf<OutcomeIndex>(OutcomeIndex);
