import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Timeframe = {
  _1H: "1h",
  _4H: "4h",
  _24H: "24h",
  _7D: "7d",
} as const;
export type Timeframe = (typeof Timeframe)[keyof typeof Timeframe] | (string & {});

export const timeframeSchema: EnumSchema<Timeframe> = s.enumOf<Timeframe>(Timeframe);
