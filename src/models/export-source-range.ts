import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pnlSeriesStatusSchema, type PnlSeriesStatus } from "./pnl-series-status.js";

export type ExportSourceRange = {
  /**
   * The first UTC day in the export file's pnl section, the wallet's sports and esports realized
   * P&L by day: the file's export_metadata.pnl_date_from. Null when that section has no day,
   * including while pnl_series_status is pending.
   */
  firstPnlDate: string | null;
  /**
   * The last UTC day in the export file's pnl section: the file's export_metadata.pnl_date_to. Null
   * when that section has no day.
   */
  lastPnlDate: string | null;
  /**
   * Whether the export file's pnl section holds the wallet's sports and esports day series, the
   * file's export_metadata.pnl_series_status. pending means 0xinsider has not computed the series
   * yet: the dates are null and counts.pnl_days is 0, which then never means the wallet has no day.
   * A wallet that traded no sports or esports market is ready with null dates and counts.pnl_days
   * 0: it never gets a series, and with nothing stored completeness.status is empty (since
   * 2026-10-29, #30620, #30657).
   */
  pnlSeriesStatus: PnlSeriesStatus;
  /** The latest trade in the wallet's sports and esports markets. Null when it has none. */
  latestTradeAt: Date | null;
  /** Same instant as latest_trade_at: the latest activity of the markets the export holds. */
  latestMarketActivityAt: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportSourceRangeSchema: Schema<ExportSourceRange> = s.object<ExportSourceRange>(
  {
    firstPnlDate: s.nullable(s.dateOnly()),
    lastPnlDate: s.nullable(s.dateOnly()),
    pnlSeriesStatus: pnlSeriesStatusSchema,
    latestTradeAt: s.nullable(s.dateTime()),
    latestMarketActivityAt: s.nullable(s.dateTime()),
    _keysMap: {
      firstPnlDate: "first_pnl_date",
      lastPnlDate: "last_pnl_date",
      pnlSeriesStatus: "pnl_series_status",
      latestTradeAt: "latest_trade_at",
      latestMarketActivityAt: "latest_market_activity_at",
    },
  },
  { additionalProperties: s.json() },
);
