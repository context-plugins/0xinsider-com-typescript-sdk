import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketScopeSchema, type MarketScope } from "./market-scope.js";
import { topLargeTradeSchema, type TopLargeTrade } from "./top-large-trade.js";
import { topWhaleTradeSchema, type TopWhaleTrade } from "./top-whale-trade.js";

export type ReportPayload = {
  /**
   * Canonical key since #16304; total_whale_trades is its deprecated spelling, emitted beside it
   * with the same value until its sunset on 2027-02-01 (#29352).
   */
  totalLargeTrades: number | null;
  totalWhaleTrades: number | null;
  /**
   * Canonical key since #16304; total_whale_volume is its deprecated spelling, emitted beside it
   * with the same value until its sunset on 2027-02-01 (#29352).
   */
  totalLargeTradeVolume: number | null;
  totalWhaleVolume: number | null;
  biggestTradeSize: number | null;
  activeTraders: number | null;
  /**
   * Canonical key since #16304; top_whale_trades is its deprecated spelling, emitted beside it with
   * the same value until its sunset on 2027-02-01 (#29352).
   */
  topLargeTrades: TopLargeTrade[] | null;
  topWhaleTrades: TopWhaleTrade[] | null;
  categories: Record<string, unknown>[] | null;
  /**
   * Counts of current grades for distinct Polymarket traders with at least one whale alert in the
   * report's source date range. The grade is the current projection at snapshot materialization
   * time, not a historical grade at trade time. Traders without a current ranking projection are
   * omitted; a null grade entry means the active trader's current grade is unavailable.
   */
  gradeDistribution: Record<string, unknown>[] | null;
  /**
   * Which markets the report counts. sports_and_esports for a period that ends on or after
   * 2026-10-21: totals, categories, top trades and the grade cohort cover sports and esports
   * markets only. all_markets for an earlier period, whose stored report keeps every Polymarket
   * market it published.
   */
  marketScope: MarketScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportPayloadSchema: Schema<ReportPayload> = s.object<ReportPayload>(
  {
    totalLargeTrades: s.nullable(s.int()),
    totalWhaleTrades: s.nullable(s.int()),
    totalLargeTradeVolume: s.nullable(s.float64()),
    totalWhaleVolume: s.nullable(s.float64()),
    biggestTradeSize: s.nullable(s.float64()),
    activeTraders: s.nullable(s.int()),
    topLargeTrades: s.nullable(s.array(s.lazy(() => topLargeTradeSchema))),
    topWhaleTrades: s.nullable(s.array(s.lazy(() => topWhaleTradeSchema))),
    categories: s.nullable(s.array(s.record(s.string(), s.unknown()))),
    gradeDistribution: s.nullable(s.array(s.record(s.string(), s.unknown()))),
    marketScope: marketScopeSchema,
    _keysMap: {
      totalLargeTrades: "total_large_trades",
      totalWhaleTrades: "total_whale_trades",
      totalLargeTradeVolume: "total_large_trade_volume",
      totalWhaleVolume: "total_whale_volume",
      biggestTradeSize: "biggest_trade_size",
      activeTraders: "active_traders",
      topLargeTrades: "top_large_trades",
      topWhaleTrades: "top_whale_trades",
      gradeDistribution: "grade_distribution",
      marketScope: "market_scope",
    },
  },
  { additionalProperties: s.json() },
);
