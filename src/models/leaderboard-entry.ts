import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pnlCorrectionLeaderboardEntrySchema,
  type PnlCorrectionLeaderboardEntry,
} from "./pnl-correction-leaderboard-entry.js";
import {
  streakTierLeaderboardEntrySchema,
  type StreakTierLeaderboardEntry,
} from "./streak-tier-leaderboard-entry.js";
import {
  traderPnlInScopeLeaderboardEntrySchema,
  type TraderPnlInScopeLeaderboardEntry,
} from "./trader-pnl-in-scope-leaderboard-entry.js";

export type LeaderboardEntry = {
  id: string;
  address: string;
  username?: string;
  grade?: string;
  /**
   * Hot-streak tier (trailing-7d cross-sectional percentile); a separate axis from the all-time
   * grade. Omitted when there is no recent activity.
   */
  streakTier?: StreakTierLeaderboardEntry;
  score?: number;
  /**
   * Deprecated since 2026-10-27 and never sent. It was Polymarket's all-time leaderboard P&L, which
   * covered every Polymarket market of the wallet, and wallet figures cover sports and esports
   * markets only (#29971). Read in_scope.realized_pnl.
   *
   * @deprecated
   */
  pnl?: number;
  /**
   * Deprecated since 2026-10-27 and never sent. It was native Polymarket realized P&L over every
   * Polymarket market of the wallet, and wallet figures cover sports and esports markets only
   * (#29971). Read in_scope.realized_pnl.
   *
   * @deprecated
   */
  realizedPnl?: number;
  /**
   * Deprecated since 2026-10-27 and never sent. It was the neg-risk conversion correction to the
   * wallet-wide realized_pnl (#29971). Its sports and esports part is inside in_scope.realized_pnl.
   */
  pnlCorrection?: PnlCorrectionLeaderboardEntry;
  /**
   * Deprecated since 2026-10-27 and never sent. It was full-history USD cash volume over every
   * Polymarket market of the wallet, and wallet figures cover sports and esports markets only
   * (#29971).
   *
   * @deprecated
   */
  volume?: number;
  /**
   * Sports and esports markets on the wallet's record, the same count as in_scope.markets. Since
   * 2026-10-27 (#29971); before, it counted every Polymarket market. Sent exactly when in_scope is.
   */
  marketsTraded?: number;
  /**
   * The wallet's sports and esports win rate, in_scope.win_rate rounded to four places. Since
   * 2026-10-27 (#29971); before, it covered every Polymarket market. ?category= decides WHICH
   * wallets are listed (the wallet must be ranked in that category); it does not rescope this
   * field. For a per-category record use GET /api/v1/trader/{address}/categories. Omitted when
   * in_scope is omitted or has no win rate.
   */
  winRate?: number;
  /**
   * Additive (#27859): the wallet's sports and esports record, the same object as GET
   * /api/v1/trader/{address} pnl.in_scope, as of the leaderboard's last refresh. The 0xinsider
   * leaderboard page shows and sorts by in_scope.realized_pnl and in_scope.win_rate. Omitted until
   * 0xinsider has computed the wallet's record; absent means not computed yet, never zero.
   */
  inScope?: TraderPnlInScopeLeaderboardEntry;
  /**
   * Observed trading style identifier. New rows use two_sided, category_focused, high_activity,
   * diversified, mixed, or unclassified, counted over the wallet's sports and esports markets only.
   * Historical identifiers remain readable during normal reclassification; style does not predict
   * skill or intent.
   */
  strategyType?: string;
  /** Provider platform. Always polymarket. @default "polymarket" */
  platform?: "polymarket";
  lastActive?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const leaderboardEntrySchema: Schema<LeaderboardEntry> = s.object<LeaderboardEntry>(
  {
    id: s.string(),
    address: s.string(),
    username: s.optional(s.string()),
    grade: s.optional(s.string()),
    streakTier: s.optional(s.lazy(() => streakTierLeaderboardEntrySchema)),
    score: s.optional(s.float64()),
    pnl: s.optional(s.float64()),
    realizedPnl: s.optional(s.float64()),
    pnlCorrection: s.optional(s.lazy(() => pnlCorrectionLeaderboardEntrySchema)),
    volume: s.optional(s.float64()),
    marketsTraded: s.optional(s.int()),
    winRate: s.optional(s.float64()),
    inScope: s.optional(s.lazy(() => traderPnlInScopeLeaderboardEntrySchema)),
    strategyType: s.optional(s.string()),
    platform: s.defaulted(s.literal("polymarket"), "polymarket"),
    lastActive: s.optional(s.dateTime()),
    _keysMap: {
      streakTier: "streak_tier",
      realizedPnl: "realized_pnl",
      pnlCorrection: "pnl_correction",
      marketsTraded: "markets_traded",
      winRate: "win_rate",
      inScope: "in_scope",
      strategyType: "strategy_type",
      lastActive: "last_active",
    },
  },
  { additionalProperties: s.json() },
);
