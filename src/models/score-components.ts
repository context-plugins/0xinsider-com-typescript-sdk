import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScoreComponents = {
  volumeSignal: number | null;
  /**
   * Canonical key since #16304; whale_signal is its deprecated spelling, emitted beside it with the
   * same value until its sunset on 2027-02-01 (#29352).
   */
  largeTradeSignal: number | null;
  /**
   * Deprecated spelling of large_trade_signal, emitted beside it with the same value. Sunset
   * 2027-02-01 (#29352): removed from V1 on that date; read large_trade_signal.
   *
   * @deprecated
   */
  whaleSignal: number | null;
  liquiditySignal: number | null;
  recencySignal: number | null;
  /**
   * Canonical key since #16308; smart_money_signal is its deprecated spelling, emitted beside it
   * with the same value until its sunset on 2027-02-01 (#29352).
   */
  sharpMoneySignal: number | null;
  /**
   * Deprecated spelling of sharp_money_signal; emitted beside it with the same value. Sunset
   * 2027-02-01 (#29352): removed from V1 on that date; read sharp_money_signal.
   *
   * @deprecated
   */
  smartMoneySignal: number | null;
  priceMoveSignal: number | null;
  missingPricePenalty: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scoreComponentsSchema: Schema<ScoreComponents> = s.object<ScoreComponents>(
  {
    volumeSignal: s.nullable(s.float64()),
    largeTradeSignal: s.nullable(s.float64()),
    whaleSignal: s.nullable(s.float64()),
    liquiditySignal: s.nullable(s.float64()),
    recencySignal: s.nullable(s.float64()),
    sharpMoneySignal: s.nullable(s.float64()),
    smartMoneySignal: s.nullable(s.float64()),
    priceMoveSignal: s.nullable(s.float64()),
    missingPricePenalty: s.float64(),
    _keysMap: {
      volumeSignal: "volume_signal",
      largeTradeSignal: "large_trade_signal",
      whaleSignal: "whale_signal",
      liquiditySignal: "liquidity_signal",
      recencySignal: "recency_signal",
      sharpMoneySignal: "sharp_money_signal",
      smartMoneySignal: "smart_money_signal",
      priceMoveSignal: "price_move_signal",
      missingPricePenalty: "missing_price_penalty",
    },
  },
  { additionalProperties: s.json() },
);
