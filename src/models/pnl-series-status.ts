import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the export file's pnl section holds the wallet's sports and esports day series, the
 * file's export_metadata.pnl_series_status. pending means 0xinsider has not computed the series
 * yet: the dates are null and counts.pnl_days is 0, which then never means the wallet has no day. A
 * wallet that traded no sports or esports market is ready with null dates and counts.pnl_days 0: it
 * never gets a series, and with nothing stored completeness.status is empty (since 2026-10-29,
 * #30620, #30657).
 */
export const PnlSeriesStatus = {
  Ready: "ready",
  Pending: "pending",
} as const;
export type PnlSeriesStatus = (typeof PnlSeriesStatus)[keyof typeof PnlSeriesStatus] | (string & {});

export const pnlSeriesStatusSchema: EnumSchema<PnlSeriesStatus> = s.enumOf<PnlSeriesStatus>(PnlSeriesStatus);
