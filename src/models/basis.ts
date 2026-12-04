import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Basis = {
  Midpoint: "midpoint",
  LastTrade: "last_trade",
} as const;
export type Basis = (typeof Basis)[keyof typeof Basis] | (string & {});

export const basisSchema: EnumSchema<Basis> = s.enumOf<Basis>(Basis);
