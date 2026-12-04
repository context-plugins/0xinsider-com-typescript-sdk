import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * One bucketed OHLC price candle. Prices are in provider [0, 1] units, truncated to 4 decimals at
 * the rendering edge.
 */
export type Candle = {
  /**
   * Bucket-start unix epoch (seconds): UTC midnight for 1d, the ISO-week Monday's UTC midnight for
   * 1w.
   */
  t: number;
  /** Open price in provider [0, 1] units (first observed point in the bucket). */
  o: number;
  /** High price in provider [0, 1] units (max observed in the bucket). */
  h: number;
  /** Low price in provider [0, 1] units (min observed in the bucket). */
  l: number;
  /** Close price in provider [0, 1] units (last observed point in the bucket). */
  c: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const candleSchema: Schema<Candle> = s.object<Candle>(
  {
    t: s.int(),
    o: s.float64(),
    h: s.float64(),
    l: s.float64(),
    c: s.float64(),
  },
  { additionalProperties: s.json() },
);
