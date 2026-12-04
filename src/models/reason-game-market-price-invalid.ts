import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReasonGameMarketPriceInvalid = {
  TeamCardinality: "team_cardinality",
  OutcomeCardinality: "outcome_cardinality",
  PriceCardinality: "price_cardinality",
  NonFinitePrice: "non_finite_price",
  OutOfRangePrice: "out_of_range_price",
  NonComplementaryPrices: "non_complementary_prices",
  AmbiguousIdentity: "ambiguous_identity",
  FinalIdentityMismatch: "final_identity_mismatch",
} as const;
export type ReasonGameMarketPriceInvalid =
  | (typeof ReasonGameMarketPriceInvalid)[keyof typeof ReasonGameMarketPriceInvalid]
  | (string & {});

export const reasonGameMarketPriceInvalidSchema: EnumSchema<ReasonGameMarketPriceInvalid> =
  s.enumOf<ReasonGameMarketPriceInvalid>(ReasonGameMarketPriceInvalid);
