import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Series = {
  /** The decided pick's publish date (YYYY-MM-DD). */
  date: string;
  /**
   * Running cumulative stake_usd-per-pick profit (USD) through this pick; valued losses and priced
   * wins are booked, while a non-valued decided row carries profit forward unchanged.
   */
  netProfitUsd: number;
  /** Running rolling hit rate (wins / decided * 100, to 1 decimal) through this pick. */
  hitRatePct: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const seriesSchema: Schema<Series> = s.object<Series>(
  {
    date: s.dateOnly(),
    netProfitUsd: s.float64(),
    hitRatePct: s.float64(),
    _keysMap: {
      netProfitUsd: "net_profit_usd",
      hitRatePct: "hit_rate_pct",
    },
  },
  { additionalProperties: s.json() },
);
