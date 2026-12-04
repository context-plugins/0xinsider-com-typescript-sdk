import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Additive (#27859): the wallet's sports and esports record, the same object as GET
 * /api/v1/trader/{address} pnl.in_scope, as of the leaderboard's last refresh. The 0xinsider
 * leaderboard page shows and sorts by in_scope.realized_pnl and in_scope.win_rate. Omitted until
 * 0xinsider has computed the wallet's record; absent means not computed yet, never zero.
 */
export type TraderPnlInScopeLeaderboardEntry = {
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

export const traderPnlInScopeLeaderboardEntrySchema: Schema<TraderPnlInScopeLeaderboardEntry> =
  s.object<TraderPnlInScopeLeaderboardEntry>(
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
