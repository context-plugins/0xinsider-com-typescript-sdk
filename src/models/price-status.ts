import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PriceStatus = {
  Available: "available",
  Unavailable: "unavailable",
} as const;
export type PriceStatus = (typeof PriceStatus)[keyof typeof PriceStatus] | (string & {});

export const priceStatusSchema: EnumSchema<PriceStatus> = s.enumOf<PriceStatus>(PriceStatus);
