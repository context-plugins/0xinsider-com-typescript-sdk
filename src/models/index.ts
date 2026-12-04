import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Index = {
  _0: 0,
  _1: 1,
} as const;
export type Index = (typeof Index)[keyof typeof Index] | (number & {});

export const indexSchema: EnumSchema<Index> = s.enumOf<Index>(Index);
