import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EntryModel = {
  date: string;
  /**
   * Sports and esports markets this wallet traded on this UTC day, counted from the fills 0xinsider
   * stores for it. Omitted on a day whose stored fills include a market outside sports and esports
   * (stored before October 2026), where the count would include it, and on a day above 20 times the
   * wallet's median day.
   */
  marketsTraded?: number;
  /**
   * Volume in USD this wallet traded on this UTC day in sports and esports markets, buys and sells:
   * each fill's size times its price, fees excluded, the measure of Polymarket user-volume
   * `volume_usdc`, summed from the fills 0xinsider stores for it. A day stored before 2026-10-27
   * counts the cash each fill moved, fee included, until it is recomputed. Not Polymarket's share
   * count, and not the full-history stats.total_volume on GET /api/v1/trader/{address}, which
   * covers every market. Omitted on a day with realized P&L and no stored sports or esports fill,
   * and, with markets_traded, on a day above 20 times the wallet's median day.
   */
  totalVolume?: number;
  /** Running sum of daily_change through this day. */
  cumulativeProfit?: number;
  /** The same running sum as cumulative_profit. */
  totalPnl?: number;
  /**
   * Realized P&L of the wallet's sports and esports markets dated to this UTC day: a settled market
   * on its resolution day, else its last trade day; an open market's realized part on its last
   * trade day. 0 on a day with volume and nothing realized.
   */
  dailyChange: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entryModelSchema: Schema<EntryModel> = s.object<EntryModel>(
  {
    date: s.dateOnly(),
    marketsTraded: s.optional(s.int()),
    totalVolume: s.optional(s.float64()),
    cumulativeProfit: s.optional(s.float64()),
    totalPnl: s.optional(s.float64()),
    dailyChange: s.float64(),
    _keysMap: {
      marketsTraded: "markets_traded",
      totalVolume: "total_volume",
      cumulativeProfit: "cumulative_profit",
      totalPnl: "total_pnl",
      dailyChange: "daily_change",
    },
  },
  { additionalProperties: s.json() },
);
