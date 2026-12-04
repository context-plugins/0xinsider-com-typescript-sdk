import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { candleSchema, type Candle } from "./candle.js";
import { outcomeSchema, type Outcome } from "./outcome.js";

/** One outcome token's bucketed candle series. */
export type OutcomeCandles = {
  /** Provider CLOB token id the candles were read for. */
  tokenId: string;
  /** Canonical side label. */
  outcome: Outcome;
  /** OHLC candles for this outcome token, ascending by bucket start. */
  candles: Candle[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outcomeCandlesSchema: Schema<OutcomeCandles> = s.object<OutcomeCandles>(
  {
    tokenId: s.string(),
    outcome: outcomeSchema,
    candles: s.array(s.lazy(() => candleSchema)),
    _keysMap: {
      tokenId: "token_id",
    },
  },
  { additionalProperties: s.json() },
);
