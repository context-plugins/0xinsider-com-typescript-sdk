import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  basis0XinsiderComTradersApiSchema,
  type Basis0XinsiderComTradersApi,
} from "./basis0-xinsider-com-traders-api.js";

/**
 * How the daily series adds up to the wallet's Sports P&L, full precision: dated_pnl + undated_pnl
 * = realized_pnl. null while series_status is pending, and for a wallet that traded no sports or
 * esports market or trades only combos, which has no record (#30589, #30657, #30637).
 */
export type Realized = {
  /**
   * The rule behind realized_pnl, the same basis as pnl.in_scope.basis on GET
   * /api/v1/trader/{address}.
   */
  basis: Basis0XinsiderComTradersApi;
  /**
   * The wallet's Sports P&L: pnl.in_scope.realized_pnl on GET /api/v1/trader/{address}. null when
   * the wallet has no published realized figure.
   */
  realizedPnl: number | null;
  /** The sum of every day's daily_change over the full history, whatever from/to say. */
  datedPnl: number;
  /**
   * realized_pnl less dated_pnl. realized_pnl starts from Polymarket's figures under either basis
   * (its sports and esports figures, or its published figure for the whole wallet split by cost)
   * and the days from the per-market record, so undated_pnl holds the wallet's share of Polymarket
   * rebates, the in-scope part of the neg-risk conversion correction, any market with no trade
   * date, and the difference between Polymarket's figure and the per-market record, which on some
   * wallets is most of it. null exactly when realized_pnl is.
   */
  undatedPnl: number | null;
};

export const realizedSchema: Schema<Realized> = s.object<Realized>({
  basis: basis0XinsiderComTradersApiSchema,
  realizedPnl: s.nullable(s.float64()),
  datedPnl: s.float64(),
  undatedPnl: s.nullable(s.float64()),
  _keysMap: {
    realizedPnl: "realized_pnl",
    datedPnl: "dated_pnl",
    undatedPnl: "undated_pnl",
  },
});
