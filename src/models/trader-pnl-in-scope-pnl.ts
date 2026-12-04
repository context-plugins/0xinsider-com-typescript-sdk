import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Additive (#27311): the wallet's sports and esports record, the figure the 0xinsider profile
 * headlines, dated by the sports_record data_quality group. Omitted until 0xinsider has computed
 * the wallet's record; absent means not computed yet, never zero. Also omitted for a wallet that
 * traded no sports or esports market, which never gets a record: then stats.markets_traded is 0 and
 * the sports_record group is partial with owner traders.last_synced (since 2026-10-29, #30589,
 * #30657). Also omitted for a wallet that trades only combos and holds no single sports or esports
 * market: the record counts single markets, so it has none, stats.markets_traded and stats.win_rate
 * are omitted, and the sports_record group is partial with owner traders.last_synced (since
 * 2026-10-29, #30637). Since 2026-10-27 it is the wallet's only P&L figure besides pnl.unrealized
 * (#29830).
 */
export type TraderPnlInScopePnl = {
  /**
   * The rule behind realized_pnl: polymarket_sports_esports_v1 (Polymarket's sports and esports
   * category figures plus apportioned rebates) or sports_esports_split_v1 (the published realized
   * figure split by cost). A new value means the rule changed; compare figures only within one
   * basis.
   */
  basis: string;
  /**
   * Sports and esports realized P&L in USD, display-safe. null when the split basis has no
   * published realized figure to split.
   */
  realizedPnl: number | null;
  /** Sports and esports markets the wallet has traded, any status. */
  markets: number;
  /** Of those, the markets that have resolved. */
  marketsResolved: number;
  /**
   * Share of decided sports and esports markets the wallet won, 0 to 1. null with no decided
   * market.
   */
  winRate: number | null;
  /**
   * The wallet's markets outside sports and esports, which 0xinsider no longer lists: those it
   * still stores, those whose rows it deleted and counted, and those of other categories first
   * traded since 2026-10-26, which it does not store and counts as the wallet syncs (#30165).
   */
  marketsOutOfScope: number;
  /** When the record behind these figures was computed. */
  asOf: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderPnlInScopePnlSchema: Schema<TraderPnlInScopePnl> = s.object<TraderPnlInScopePnl>(
  {
    basis: s.string(),
    realizedPnl: s.nullable(s.float64()),
    markets: s.int(),
    marketsResolved: s.int(),
    winRate: s.nullable(s.float64()),
    marketsOutOfScope: s.int(),
    asOf: s.dateTime(),
    _keysMap: {
      realizedPnl: "realized_pnl",
      marketsResolved: "markets_resolved",
      winRate: "win_rate",
      marketsOutOfScope: "markets_out_of_scope",
      asOf: "as_of",
    },
  },
  { additionalProperties: s.json() },
);
