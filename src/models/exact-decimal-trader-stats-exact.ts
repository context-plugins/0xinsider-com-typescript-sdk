import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * stats.total_volume as an exact decimal: the sports and esports USD volume, the sum of every
 * stored trade day's `trader_trade_daily_rollups.in_scope_volume_total` (#29830). Polymarket's
 * full-history wallet-wide user volume before 2026-10-27.
 */
export type ExactDecimalTraderStatsExact = {
  /**
   * Plain decimal text at full source precision, including a minus sign for negative values and
   * trailing zeros when the source scale carries them. Parse as an arbitrary-precision decimal.
   */
  value: string;
  /** Unit of the value, such as `USD`, `USD/share`, or `shares`. */
  unit: string;
  /** Number of digits after the decimal point in `value`'s source atom. */
  scale: number;
  /** Backend-owned source or derivation basis. Treat it as provenance, not as a display label. */
  basis: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const exactDecimalTraderStatsExactProperties: s.Shape<ExactDecimalTraderStatsExact> = {
  value: s.string(),
  unit: s.string(),
  scale: s.int(),
  basis: s.string(),
};

export const exactDecimalTraderStatsExactInternalSchema: Schema<ExactDecimalTraderStatsExact> =
  s.object<ExactDecimalTraderStatsExact>(exactDecimalTraderStatsExactProperties, {
    additionalProperties: s.json(),
  });

export const exactDecimalTraderStatsExactSchema: Schema<ExactDecimalTraderStatsExact> = s.lazySchema(() =>
  s.object<ExactDecimalTraderStatsExact>(
    {
      ...exactDecimalTraderStatsExactProperties,
      value: s.string().check(s.pattern("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?$")),
      scale: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
