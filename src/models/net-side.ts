import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Aggregate recent flow direction on the market; null when unavailable. */
export const NetSide = {
  Buy: "BUY",
  Sell: "SELL",
} as const;
export type NetSide = (typeof NetSide)[keyof typeof NetSide] | (string & {});

export const netSideSchema: EnumSchema<NetSide> = s.enumOf<NetSide>(NetSide);
