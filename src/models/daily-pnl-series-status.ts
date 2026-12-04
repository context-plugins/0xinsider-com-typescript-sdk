import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `ready` when daily_pnl_series is served; an all-zero one is a wallet with no sports or esports
 * P&L in the window. `pending` when the wallet's sports and esports record does not carry its daily
 * series yet, or the wallet is not in the 0xinsider database: daily_pnl_series is empty and never
 * means zero. Retry later.
 */
export const DailyPnlSeriesStatus = {
  Ready: "ready",
  Pending: "pending",
} as const;
export type DailyPnlSeriesStatus =
  | (typeof DailyPnlSeriesStatus)[keyof typeof DailyPnlSeriesStatus]
  | (string & {});

export const dailyPnlSeriesStatusSchema: EnumSchema<DailyPnlSeriesStatus> =
  s.enumOf<DailyPnlSeriesStatus>(DailyPnlSeriesStatus);
