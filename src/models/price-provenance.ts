import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Which provider price observation supplies this leg. */
export const PriceProvenance = {
  GammaOutcomePrices: "gamma_outcome_prices",
  ClobDisplay: "clob_display",
} as const;
export type PriceProvenance = (typeof PriceProvenance)[keyof typeof PriceProvenance] | (string & {});

export const priceProvenanceSchema: EnumSchema<PriceProvenance> = s.enumOf<PriceProvenance>(PriceProvenance);
