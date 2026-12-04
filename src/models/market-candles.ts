import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outcomeCandlesSchema, type OutcomeCandles } from "./outcome-candles.js";
import { resolutionSchema, type Resolution } from "./resolution.js";

/**
 * Provider-first bucketed OHLC price candles for a market's outcome tokens, derived from our stored
 * copy of the Polymarket CLOB prices-history series (covers open and resolved markets).
 */
export type MarketCandles = {
  /** Market condition id the candles were read for. */
  conditionId: string;
  /** Bucketing granularity that produced these candles. */
  resolution: Resolution;
  /**
   * One entry per present provider token (YES first, then NO); empty when no tokens have been
   * fetched yet.
   */
  outcomes: OutcomeCandles[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketCandlesSchema: Schema<MarketCandles> = s.object<MarketCandles>(
  {
    conditionId: s.string(),
    resolution: resolutionSchema,
    outcomes: s.array(s.lazy(() => outcomeCandlesSchema)),
    _keysMap: {
      conditionId: "condition_id",
    },
  },
  { additionalProperties: s.json() },
);
