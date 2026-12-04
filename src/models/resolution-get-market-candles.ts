import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResolutionGetMarketCandles = {
  _1D: "1d",
  _1W: "1w",
} as const;
export type ResolutionGetMarketCandles =
  | (typeof ResolutionGetMarketCandles)[keyof typeof ResolutionGetMarketCandles]
  | (string & {});

export const resolutionGetMarketCandlesSchema: EnumSchema<ResolutionGetMarketCandles> =
  s.enumOf<ResolutionGetMarketCandles>(ResolutionGetMarketCandles);
