import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * The last daily point strictly before `from`: the cumulative baseline the window was cut away
 * from. null when the request set no lower bound, or when the window starts at or before the first
 * stored point and the slice already begins at the start of the history. Cumulative values in
 * `entries` and `drawdown` are never rebased to the window, so this is the figure to subtract for a
 * window-relative change.
 */
export type Anchor = {
  date: string;
  /**
   * Cumulative profit carried into the window; null when the stored point has none, the same
   * nullability entries[].cumulative_profit has.
   */
  cumulativeProfit: number | null;
  /** Cumulative total P&L carried into the window; null on the same terms. */
  totalPnl: number | null;
  /**
   * Underwater value at the anchor date; null when that date has no drawdown point, which happens
   * exactly when its cumulative_profit is null. The running peak behind the window is
   * cumulative_profit minus drawdown (drawdown is zero or negative).
   */
  drawdown: number | null;
};

export const anchorSchema: Schema<Anchor> = s.object<Anchor>({
  date: s.dateOnly(),
  cumulativeProfit: s.nullable(s.float64()),
  totalPnl: s.nullable(s.float64()),
  drawdown: s.nullable(s.float64()),
  _keysMap: {
    cumulativeProfit: "cumulative_profit",
    totalPnl: "total_pnl",
  },
});
