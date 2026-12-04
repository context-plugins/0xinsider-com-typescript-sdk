import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Monthly = {
  year: number;
  month: number;
  pnl: number;
  /**
   * The month's entries[].markets_traded summed: a market traded on several days counts once a day.
   * null when a day of the month has total_volume and no markets_traded, a day whose stored fills
   * include a market outside sports and esports, where a sum would undercount. A day with no stored
   * fill, or above 20 times the wallet's median day, adds 0.
   */
  marketsTraded: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monthlySchema: Schema<Monthly> = s.object<Monthly>(
  {
    year: s.int(),
    month: s.int(),
    pnl: s.float64(),
    marketsTraded: s.nullable(s.int()),
    _keysMap: {
      marketsTraded: "markets_traded",
    },
  },
  { additionalProperties: s.json() },
);
