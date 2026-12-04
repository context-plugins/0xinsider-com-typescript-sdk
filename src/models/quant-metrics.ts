import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * Deprecated since 2026-10-27 and never sent. These advanced risk and performance metrics covered
 * every Polymarket market of the wallet, and wallet figures cover sports and esports markets only
 * (#29589). expand=quant_metrics is still accepted and adds nothing. For the sports and esports
 * record read pnl.in_scope here, and GET /api/v1/trader/{address}/pnl for its daily series. The
 * member shape below is what the object held before; it is kept so existing type declarations still
 * compile.
 */
export type QuantMetrics = {
  /** Trader smart score on a 0..100 display scale; higher is stronger. Null when unavailable. */
  smartScore: number | null;
  /**
   * Copyability score, 0-100. Same base as smart_score minus penalties for traits that make a
   * strategy hard to replicate: -20 if fewer than 50 markets traded, -15 if positions are highly
   * concentrated, -15 if position sizing exceeds about 2x Kelly, -10 if the largest loss on one
   * settled market exceeds 30% of the capital the wallet deployed across all its positions, -10 if
   * edge is inconsistent; result clamped to 0-100. Higher means easier to follow. null when
   * insufficient history.
   */
  copyScore: number | null;
  /**
   * Sharpe ratio over the trailing 30 days (risk-adjusted return; higher is better). Magnitude can
   * be large for small samples. null when insufficient history.
   */
  sharpe30D: number | null;
  /**
   * Sharpe ratio over the trailing 7 days (risk-adjusted return; higher is better). null when
   * insufficient history.
   */
  sharpe7D: number | null;
  /**
   * Gross profit divided by gross loss; greater than 1 is profitable. Capped at 1000 when there are
   * effectively no losses. null when insufficient history.
   */
  profitFactor: number | null;
  /**
   * Share of the trader's last 30 days with realized P&L that closed positive, 0-1 (higher is more
   * consistent). A day with no realized P&L is not one of them, so the window can span months. null
   * below 10 such days; null never means 0.
   */
  edgeConsistency: number | null;
  /**
   * Cross-sectional percentile rank of the trader's Sharpe ratio versus all traders, 0-100. null
   * when insufficient history.
   */
  sharpePercentile: number | null;
  /**
   * Cross-sectional percentile rank of profit factor versus all traders, 0-100. null when
   * insufficient history.
   */
  pfPercentile: number | null;
  /**
   * Cross-sectional percentile rank of edge consistency versus all traders, 0-100. null when
   * insufficient history.
   */
  consistencyPercentile: number | null;
};

export const quantMetricsSchema: Schema<QuantMetrics> = s.object<QuantMetrics>({
  smartScore: s.nullable(s.float64()),
  copyScore: s.nullable(s.float64()),
  sharpe30D: s.nullable(s.float64()),
  sharpe7D: s.nullable(s.float64()),
  profitFactor: s.nullable(s.float64()),
  edgeConsistency: s.nullable(s.float64()),
  sharpePercentile: s.nullable(s.float64()),
  pfPercentile: s.nullable(s.float64()),
  consistencyPercentile: s.nullable(s.float64()),
  _keysMap: {
    smartScore: "smart_score",
    copyScore: "copy_score",
    sharpe30D: "sharpe_30d",
    sharpe7D: "sharpe_7d",
    profitFactor: "profit_factor",
    edgeConsistency: "edge_consistency",
    sharpePercentile: "sharpe_percentile",
    pfPercentile: "pf_percentile",
    consistencyPercentile: "consistency_percentile",
  },
});
