import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categorySkillModelReadinessSchema,
  type CategorySkillModelReadiness,
} from "./category-skill-model-readiness.js";
import {
  categorySkillV2InternalSchema,
  categorySkillV2Schema,
  type CategorySkillV2,
} from "./category-skill-v2.js";
import { dataQualityTraderSchema, type DataQualityTrader } from "./data-quality-trader.js";
import { gradeSchema, type Grade } from "./grade.js";
import { pnlInternalSchema, pnlSchema, type Pnl } from "./pnl.js";
import { quantMetricsSchema, type QuantMetrics } from "./quant-metrics.js";
import { statsInternalSchema, statsSchema, type Stats } from "./stats.js";
import {
  strategy0XinsiderComTradersApiSchema,
  type Strategy0XinsiderComTradersApi,
} from "./strategy0-xinsider-com-traders-api.js";
import {
  streakTierLeaderboardEntrySchema,
  type StreakTierLeaderboardEntry,
} from "./streak-tier-leaderboard-entry.js";
import {
  traderTrustTraderInternalSchema,
  traderTrustTraderSchema,
  type TraderTrustTrader,
} from "./trader-trust-trader.js";

export type Trader0XinsiderComTradersApi = {
  /** Prefixed ID (trd_...). */
  id: string;
  address: string;
  username?: string;
  grade?: Grade;
  /**
   * Hot-streak tier (trailing-7d cross-sectional percentile); a separate axis from the all-time
   * grade. Omitted when there is no recent activity.
   */
  streakTier?: StreakTierLeaderboardEntry;
  score?: number;
  /** Optional forecast score on the documented display scale. Null when unavailable. */
  forecastScore?: number;
  /**
   * Optional measured forecast context. Missing values remain unavailable rather than being
   * inferred.
   */
  forecastEvidence?: number;
  rank?: number;
  pnl: Pnl;
  /**
   * Sports and esports markets only since 2026-10-27 (#29830): markets_traded and win_rate come
   * from the wallet's sports and esports record (pnl.in_scope), and total_volume from its stored
   * trade days. A wallet that traded no sports or esports market never gets a record:
   * markets_traded is 0 and win_rate is omitted (since 2026-10-29, #30589, #30657). A wallet that
   * trades only combos has no record either: both are omitted (since 2026-10-29, #30637).
   */
  stats: Stats;
  strategy?: Strategy0XinsiderComTradersApi;
  /**
   * Per-category rank context when expand=categories is requested. Values include available rank,
   * category totals, performance and record counts; scaled_total_pnl is a legacy alias of
   * total_pnl. Its measurement basis and update timing differ from the plain record returned by GET
   * /api/v1/trader/{address}/categories, so the two need not agree. Use this for rank context and
   * that route for the plain record. Sports and esports only (#28761): keys are sports and esports
   * categories, and a category outside them is omitted, as on that route. The inner key-set is
   * intentionally unconstrained and may contain additional compatibility fields.
   */
  categoryStrengths?: Record<string, unknown>;
  /**
   * Deprecated since 2026-10-27 and never sent. These advanced risk and performance metrics covered
   * every Polymarket market of the wallet, and wallet figures cover sports and esports markets only
   * (#29589). expand=quant_metrics is still accepted and adds nothing. For the sports and esports
   * record read pnl.in_scope here, and GET /api/v1/trader/{address}/pnl for its daily series. The
   * member shape below is what the object held before; it is kept so existing type declarations
   * still compile.
   *
   * @deprecated
   */
  quantMetrics?: QuantMetrics;
  lastActive?: Date;
  syncedAt?: Date;
  /** synced, unknown, or pending. */
  syncStatus?: string;
  /**
   * Data age and coverage for this trader body. Always present. Its six groups are sync
   * (traders.last_synced, covering last_active, synced_at and sync_status), sports_record
   * (trader_product_scope_records.computed_at, covering pnl.in_scope, stats.markets_traded and
   * stats.win_rate: unavailable until the wallet's sports and esports record is computed, partial
   * while it has no decided sports or esports market; for a wallet that traded no sports or esports
   * market, which never gets a record, partial with owner traders.last_synced, as of the completed
   * sync that found none, stats.markets_traded 0 and pnl.in_scope and stats.win_rate omitted, since
   * 2026-10-29, #30589, #30657; for a wallet that trades only combos and holds no single sports or
   * esports market, partial with owner traders.last_synced and all three omitted, since 2026-10-29,
   * #30637), ranking (trader_rankings.computed_at, covering grade, score, streak_tier,
   * forecast_score and forecast_evidence), leaderboard_rank
   * (leaderboard_rank_refresh_state.completed_at, the completion time of the latest fully completed
   * global rank refresh, covering rank), volume (traders.last_synced, covering stats.total_volume,
   * the sum of the trade days the sync stores: unavailable before the first completed sync and
   * while a stored day's sports and esports volume is not computed) and positions
   * (trader_position_snapshots.last_refreshed_at with traders.last_synced as fallback, covering
   * pnl.unrealized, the open-position aggregate). Since 2026-10-27 (#29830) there is no
   * leaderboard_pnl group, and volume is dated by the sync clock instead of
   * trader_usd_volume.observed_at. The positions clock is the latest successful /positions snapshot
   * when one exists, otherwise the last completed trader sync. A rank or position value remains
   * unknown or unavailable when its clock or value is absent. For an unknown wallet every group is
   * unavailable. If the open-position read itself fails, positions is unavailable with a reason
   * that says so, pnl.unrealized is absent, and the body is answered fresh (meta.cached false) and
   * is not kept for later callers.
   */
  dataQuality: DataQualityTrader;
  /** Field-level trust metadata. Present only when expand=trust or expand[]=trust is requested. */
  trust?: TraderTrustTrader;
  /**
   * Current evidence for observed and known categories (expand=categories or expand[]=categories).
   * Omitted unless expanded. Includes insufficient, stale, unknown and degraded rows; absence of a
   * category is not proof of skill. The global grade is unchanged. Sports and esports only
   * (#28827): a category outside them is omitted, as on GET /api/v1/trader/{address}/categories.
   */
  categoryRecords?: CategorySkillV2[];
  /**
   * Model-wide readiness, read in the same database snapshot as category_records. Individual
   * category rows retain their own status.
   */
  categorySkillModel?: CategorySkillModelReadiness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trader0XinsiderComTradersApiProperties: s.Shape<Trader0XinsiderComTradersApi> = {
  id: s.string(),
  address: s.string(),
  username: s.optional(s.string()),
  grade: s.optional(s.lazy(() => gradeSchema)),
  streakTier: s.optional(s.lazy(() => streakTierLeaderboardEntrySchema)),
  score: s.optional(s.float64()),
  forecastScore: s.optional(s.float64()),
  forecastEvidence: s.optional(s.float64()),
  rank: s.optional(s.int()),
  pnl: pnlInternalSchema,
  stats: statsInternalSchema,
  strategy: s.optional(s.lazy(() => strategy0XinsiderComTradersApiSchema)),
  categoryStrengths: s.optional(s.record(s.string(), s.unknown())),
  quantMetrics: s.optional(s.lazy(() => quantMetricsSchema)),
  lastActive: s.optional(s.dateTime()),
  syncedAt: s.optional(s.dateTime()),
  syncStatus: s.optional(s.string()),
  dataQuality: dataQualityTraderSchema,
  trust: s.optional(s.lazy(() => traderTrustTraderInternalSchema)),
  categoryRecords: s.optional(s.array(s.lazy(() => categorySkillV2InternalSchema))),
  categorySkillModel: s.optional(s.lazy(() => categorySkillModelReadinessSchema)),
  _keysMap: {
    streakTier: "streak_tier",
    forecastScore: "forecast_score",
    forecastEvidence: "forecast_evidence",
    categoryStrengths: "category_strengths",
    quantMetrics: "quant_metrics",
    lastActive: "last_active",
    syncedAt: "synced_at",
    syncStatus: "sync_status",
    dataQuality: "data_quality",
    categoryRecords: "category_records",
    categorySkillModel: "category_skill_model",
  },
};

export const trader0XinsiderComTradersApiInternalSchema: Schema<Trader0XinsiderComTradersApi> =
  s.object<Trader0XinsiderComTradersApi>(trader0XinsiderComTradersApiProperties, {
    additionalProperties: s.json(),
  });

export const trader0XinsiderComTradersApiSchema: Schema<Trader0XinsiderComTradersApi> = s.lazySchema(() =>
  s.object<Trader0XinsiderComTradersApi>(
    {
      ...trader0XinsiderComTradersApiProperties,
      forecastEvidence: s.optional(s.float64().check(s.gte(0), s.lte(1))),
      pnl: pnlSchema,
      stats: statsSchema,
      trust: s.optional(s.lazy(() => traderTrustTraderSchema)),
      categoryRecords: s.optional(s.array(s.lazy(() => categorySkillV2Schema))),
    },
    { additionalProperties: s.json() },
  ),
);
