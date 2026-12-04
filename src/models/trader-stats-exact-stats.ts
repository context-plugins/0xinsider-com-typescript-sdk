import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exactDecimalTraderStatsExactInternalSchema,
  exactDecimalTraderStatsExactSchema,
  type ExactDecimalTraderStatsExact,
} from "./exact-decimal-trader-stats-exact.js";

/** Additive lossless counterpart to `total_volume`, present exactly when it is. */
export type TraderStatsExactStats = {
  /**
   * stats.total_volume as an exact decimal: the sports and esports USD volume, the sum of every
   * stored trade day's `trader_trade_daily_rollups.in_scope_volume_total` (#29830). Polymarket's
   * full-history wallet-wide user volume before 2026-10-27.
   */
  totalVolume: ExactDecimalTraderStatsExact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderStatsExactStatsProperties: s.Shape<TraderStatsExactStats> = {
  totalVolume: exactDecimalTraderStatsExactInternalSchema,
  _keysMap: {
    totalVolume: "total_volume",
  },
};

export const traderStatsExactStatsInternalSchema: Schema<TraderStatsExactStats> =
  s.object<TraderStatsExactStats>(traderStatsExactStatsProperties, { additionalProperties: s.json() });

export const traderStatsExactStatsSchema: Schema<TraderStatsExactStats> = s.lazySchema(() =>
  s.object<TraderStatsExactStats>(
    {
      ...traderStatsExactStatsProperties,
      totalVolume: exactDecimalTraderStatsExactSchema,
    },
    { additionalProperties: s.json() },
  ),
);
