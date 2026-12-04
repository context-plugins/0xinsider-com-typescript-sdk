import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Lookback window used for flow and trade-count context. */
export const TimeframeVariantByfwzh = {
  _1H: "1h",
  _4H: "4h",
  _24H: "24h",
  _7D: "7d",
} as const;
export type TimeframeVariantByfwzh =
  | (typeof TimeframeVariantByfwzh)[keyof typeof TimeframeVariantByfwzh]
  | (string & {});

export const timeframeVariantByfwzhSchema: EnumSchema<TimeframeVariantByfwzh> =
  s.enumOf<TimeframeVariantByfwzh>(TimeframeVariantByfwzh);
