import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Reason0XinsiderComGamesApi = {
  OutcomePricesMissing: "outcome_prices_missing",
  OutcomePriceLegMissing: "outcome_price_leg_missing",
  ZeroPriceSentinel: "zero_price_sentinel",
  DisplayPricePairUnavailable: "display_price_pair_unavailable",
  OutcomeIdentityUnavailable: "outcome_identity_unavailable",
  FinalScoreUnavailable: "final_score_unavailable",
} as const;
export type Reason0XinsiderComGamesApi =
  | (typeof Reason0XinsiderComGamesApi)[keyof typeof Reason0XinsiderComGamesApi]
  | (string & {});

export const reason0XinsiderComGamesApiSchema: EnumSchema<Reason0XinsiderComGamesApi> =
  s.enumOf<Reason0XinsiderComGamesApi>(Reason0XinsiderComGamesApi);
