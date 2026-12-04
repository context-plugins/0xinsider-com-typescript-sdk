import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exactDecimalTraderStatsExactInternalSchema,
  exactDecimalTraderStatsExactSchema,
  type ExactDecimalTraderStatsExact,
} from "./exact-decimal-trader-stats-exact.js";

/**
 * Lossless counterparts for trader statistics. The object is present exactly when
 * stats.total_volume is.
 */
export type TraderStatsExact = {
  /**
   * stats.total_volume as an exact decimal: the sports and esports USD volume, the sum of every
   * stored trade day's `trader_trade_daily_rollups.in_scope_volume_total` (#29830). Polymarket's
   * full-history wallet-wide user volume before 2026-10-27.
   */
  totalVolume: ExactDecimalTraderStatsExact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderStatsExactProperties: s.Shape<TraderStatsExact> = {
  totalVolume: exactDecimalTraderStatsExactInternalSchema,
  _keysMap: {
    totalVolume: "total_volume",
  },
};

export const traderStatsExactInternalSchema: Schema<TraderStatsExact> = s.object<TraderStatsExact>(
  traderStatsExactProperties,
  { additionalProperties: s.json() },
);

export const traderStatsExactSchema: Schema<TraderStatsExact> = s.lazySchema(() =>
  s.object<TraderStatsExact>(
    {
      ...traderStatsExactProperties,
      totalVolume: exactDecimalTraderStatsExactSchema,
    },
    { additionalProperties: s.json() },
  ),
);
