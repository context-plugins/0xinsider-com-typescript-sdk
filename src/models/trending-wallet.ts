import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dailyPnlSeriesStatusSchema, type DailyPnlSeriesStatus } from "./daily-pnl-series-status.js";
import { dailyPnlSeriesSchema, type DailyPnlSeries } from "./daily-pnl-series.js";
import {
  grade0XinsiderComLeaderboardApiSchema,
  type Grade0XinsiderComLeaderboardApi,
} from "./grade0-xinsider-com-leaderboard-api.js";
import {
  pnlCorrectionTrendingWalletSchema,
  type PnlCorrectionTrendingWallet,
} from "./pnl-correction-trending-wallet.js";
import { streakTierSchema, type StreakTier } from "./streak-tier.js";

export type TrendingWallet = {
  /** Prefixed trader ID (`trd_...`). */
  id: string;
  address: string;
  /** 1-based rank within the full ranked set (stable across pages). */
  rank: number;
  username?: string;
  /** Official Polymarket avatar URL (profileImage). */
  profileImageUrl?: string;
  /** Real provider platform; surfaced, never coerced. Polymarket only. @default "polymarket" */
  platform?: "polymarket";
  /**
   * Polymarket weekly/monthly P&L for the wallet in USD, taken from Polymarket's canonical
   * leaderboard (data-api.polymarket.com/v2/leaderboard?time_period=week|month&sort_by=PNL). This
   * is the ranking axis and the rows are returned in Polymarket's by-PNL order; it is the
   * provider's number, not a locally summed realized-leaf total.
   */
  trendingPnlUsd: number;
  /**
   * Both-sides cash volume over the window in USD, from Polymarket GET /v2/user-volume
   * (volume_usdc). Omitted when Polymarket served no volume for the wallet: an absent observation,
   * never zero. Polymarket tracks volume in whole UTC days, so this window is the whole-day span
   * covering the requested one, which is not the exact span trending_pnl_usd was scored over.
   */
  windowVolumeUsd?: number;
  /**
   * Both-sides traded volume over the window in SHARES, from the Polymarket leaderboard row, whose
   * own schema states the figure is never USD. Omitted when the row carried none.
   */
  windowVolumeShares?: number;
  windowMarketsTraded: number;
  /** Distinct in-window UTC trade days from our trades (0 if the winner is not in our DB). */
  windowTradeDays: number;
  /**
   * All-time trader grade; a separate axis from streak_tier. Led by realized profit on sports and
   * esports markets (the money actually banked, about 95 percent of the grade; since 2026-10-22,
   * the sports and esports share of the wallet's realized P&L), with forecasting calibration,
   * risk-adjusted returns, and consistency as the tie-breaker and proven-trader guardrails: any
   * grade above C requires verified net-positive realized profit on those markets, and the top
   * grades also require a real track record of resolved sports and esports markets plus a
   * survivable drawdown. Relative, so it drifts as the cohort moves. Omitted when the trader is
   * Unranked (fewer than 5 markets, or too little verified record to cohort-rank).
   */
  grade?: Grade0XinsiderComLeaderboardApi;
  /**
   * Hot-streak tier (trailing-7d cross-sectional percentile). Omitted when there is no recent
   * activity.
   */
  streakTier?: StreakTier;
  /**
   * Additive (#29971): the wallet's sports and esports realized P&L in USD, the same figure as
   * pnl.in_scope.realized_pnl on GET /api/v1/trader/{address} and the 0xinsider profile's Sports
   * P&L, as of the board's last rebuild. Context only: it does not affect the ranking, which
   * follows trending_pnl_usd. Omitted when the wallet is not in the 0xinsider database or has no
   * sports and esports record yet: absent means not computed, never zero.
   */
  inScopeRealizedPnl?: number;
  /**
   * Deprecated since 2026-10-27 and never sent. It was Polymarket's net total P&L over every
   * Polymarket market of the wallet, and wallet figures cover sports and esports markets only
   * (#29971). Read in_scope_realized_pnl.
   *
   * @deprecated
   */
  allTimePnlUsd?: number;
  /**
   * Deprecated since 2026-10-27 and never sent. It was the neg-risk conversion correction to the
   * wallet-wide all_time_pnl_usd (#29971). Its sports and esports part is inside
   * in_scope_realized_pnl.
   */
  pnlCorrection?: PnlCorrectionTrendingWallet;
  allTimeScore?: number;
  lastSynced?: Date;
  /**
   * The wallet's sports and esports realized P&L on each UTC day of the window, ascending, one
   * point a day, pnl_usd 0 on a day with none: the same in-scope realized day series the trader P&L
   * endpoint serves. Empty while daily_pnl_series_status is pending, which never means zero. It
   * leaves out non-sports markets, so it does not sum to trending_pnl_usd, which is Polymarket's
   * leaderboard figure across all markets.
   */
  dailyPnlSeries: DailyPnlSeries[];
  /**
   * `ready` when daily_pnl_series is served; an all-zero one is a wallet with no sports or esports
   * P&L in the window. `pending` when the wallet's sports and esports record does not carry its
   * daily series yet, or the wallet is not in the 0xinsider database: daily_pnl_series is empty and
   * never means zero. Retry later.
   */
  dailyPnlSeriesStatus: DailyPnlSeriesStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trendingWalletSchema: Schema<TrendingWallet> = s.object<TrendingWallet>(
  {
    id: s.string(),
    address: s.string(),
    rank: s.int(),
    username: s.optional(s.string()),
    profileImageUrl: s.optional(s.string()),
    platform: s.defaulted(s.literal("polymarket"), "polymarket"),
    trendingPnlUsd: s.float64(),
    windowVolumeUsd: s.optional(s.float64()),
    windowVolumeShares: s.optional(s.float64()),
    windowMarketsTraded: s.int(),
    windowTradeDays: s.int(),
    grade: s.optional(s.lazy(() => grade0XinsiderComLeaderboardApiSchema)),
    streakTier: s.optional(s.lazy(() => streakTierSchema)),
    inScopeRealizedPnl: s.optional(s.float64()),
    allTimePnlUsd: s.optional(s.float64()),
    pnlCorrection: s.optional(s.lazy(() => pnlCorrectionTrendingWalletSchema)),
    allTimeScore: s.optional(s.float64()),
    lastSynced: s.optional(s.dateTime()),
    dailyPnlSeries: s.array(s.lazy(() => dailyPnlSeriesSchema)),
    dailyPnlSeriesStatus: dailyPnlSeriesStatusSchema,
    _keysMap: {
      profileImageUrl: "profile_image_url",
      trendingPnlUsd: "trending_pnl_usd",
      windowVolumeUsd: "window_volume_usd",
      windowVolumeShares: "window_volume_shares",
      windowMarketsTraded: "window_markets_traded",
      windowTradeDays: "window_trade_days",
      streakTier: "streak_tier",
      inScopeRealizedPnl: "in_scope_realized_pnl",
      allTimePnlUsd: "all_time_pnl_usd",
      pnlCorrection: "pnl_correction",
      allTimeScore: "all_time_score",
      lastSynced: "last_synced",
      dailyPnlSeries: "daily_pnl_series",
      dailyPnlSeriesStatus: "daily_pnl_series_status",
    },
  },
  { additionalProperties: s.json() },
);
