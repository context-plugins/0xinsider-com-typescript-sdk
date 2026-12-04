import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportCounts = {
  /**
   * The days in the export file's pnl section, the wallet's sports and esports realized P&L by UTC
   * day: the file's export_metadata.pnl_rows, at most its earliest 3650 days. 0 while
   * source_range.pnl_series_status is pending, and 0 with it ready for a wallet that traded no
   * sports or esports market.
   */
  pnlDays: number;
  /**
   * The wallet's sports and esports markets: the rows of the export's markets section, before its
   * 50,000-row cap.
   */
  exportedMarkets: number;
  /**
   * Estimated trades in the wallet's sports and esports markets: the summed trade counts of those
   * markets. The file counts its own rows in generation.source_watermarks.trades.rows.
   */
  estimatedTradeRows: number;
  /** Estimated file size from estimated_trade_rows and exported_markets. */
  estimatedSizeMb: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportCountsSchema: Schema<ExportCounts> = s.object<ExportCounts>(
  {
    pnlDays: s.int(),
    exportedMarkets: s.int(),
    estimatedTradeRows: s.int(),
    estimatedSizeMb: s.float64(),
    _keysMap: {
      pnlDays: "pnl_days",
      exportedMarkets: "exported_markets",
      estimatedTradeRows: "estimated_trade_rows",
      estimatedSizeMb: "estimated_size_mb",
    },
  },
  { additionalProperties: s.json() },
);
