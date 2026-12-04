import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trustMetadataTraderTrustVariantFgmfgxInternalSchema,
  trustMetadataTraderTrustVariantFgmfgxSchema,
  type TrustMetadataTraderTrustVariantFgmfgx,
} from "./trust-metadata-trader-trust-variant-fgmfgx.js";
import {
  trustMetadataTraderTrustVariantHlytewInternalSchema,
  trustMetadataTraderTrustVariantHlytewSchema,
  type TrustMetadataTraderTrustVariantHlytew,
} from "./trust-metadata-trader-trust-variant-hlytew.js";
import {
  trustMetadataTraderTrustVariantNmifklInternalSchema,
  trustMetadataTraderTrustVariantNmifklSchema,
  type TrustMetadataTraderTrustVariantNmifkl,
} from "./trust-metadata-trader-trust-variant-nmifkl.js";
import {
  trustMetadataTraderTrustVariantQvrawzInternalSchema,
  trustMetadataTraderTrustVariantQvrawzSchema,
  type TrustMetadataTraderTrustVariantQvrawz,
} from "./trust-metadata-trader-trust-variant-qvrawz.js";
import {
  trustMetadataTraderTrustVariantRetkzaInternalSchema,
  trustMetadataTraderTrustVariantRetkzaSchema,
  type TrustMetadataTraderTrustVariantRetkza,
} from "./trust-metadata-trader-trust-variant-retkza.js";
import {
  trustMetadataTraderTrustVariantYkhbucInternalSchema,
  trustMetadataTraderTrustVariantYkhbucSchema,
  type TrustMetadataTraderTrustVariantYkhbuc,
} from "./trust-metadata-trader-trust-variant-ykhbuc.js";
import {
  trustMetadataTraderTrustInternalSchema,
  trustMetadataTraderTrustSchema,
  type TrustMetadataTraderTrust,
} from "./trust-metadata-trader-trust.js";
import {
  trustMetadataVariantOybernInternalSchema,
  trustMetadataVariantOybernSchema,
  type TrustMetadataVariantOybern,
} from "./trust-metadata-variant-oybern.js";
import { trustMetadataInternalSchema, trustMetadataSchema, type TrustMetadata } from "./trust-metadata.js";

/** Field-level trust metadata. Present only when expand=trust or expand[]=trust is requested. */
export type TraderTrustTrader = {
  /**
   * Since 2026-10-27 always not_computed: pnl.total is retired and never sent (#29830). The key
   * stays so the object keeps its shape.
   */
  totalPnl: TrustMetadataTraderTrustVariantNmifkl;
  /**
   * Since 2026-10-27 always not_computed: pnl.realized and pnl.exact are retired and never sent
   * (#29830). The key stays so the object keeps its shape.
   */
  realizedPnl: TrustMetadataTraderTrust;
  /**
   * Since 2026-10-27 always not_computed: pnl.net_total is retired and never sent (#29830). The key
   * stays so the object keeps its shape.
   */
  netTotalPnl: TrustMetadataVariantOybern;
  /**
   * Deprecated since 2026-10-27 and never sent: it was present only with pnl.correction, which is
   * retired (#29830).
   */
  pnlCorrection?: TrustMetadataTraderTrustVariantYkhbuc;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  unrealizedPnl: TrustMetadata;
  /**
   * Computed, owned by trader_product_scope_records (markets) and dated by the record's
   * computed_at, since 2026-10-27 (#29830). For a wallet that traded no sports or esports market,
   * which never gets a record, owned by traders (last_synced), the completed sync that found none,
   * and dated by it, since 2026-10-29 (#30589, #30657; owned by traders (markets_traded) until
   * #30657).
   */
  marketsTraded: TrustMetadataTraderTrustVariantRetkza;
  /**
   * Computed, owned by trader_product_scope_records (win_rate) and dated by the record's
   * computed_at, since 2026-10-27 (#29830).
   */
  winRate: TrustMetadataTraderTrustVariantHlytew;
  /**
   * Since 2026-10-27 always not_computed: stats.daily_win_rate is retired and never sent (#29830).
   * The key stays so the object keeps its shape.
   */
  dailyWinRate: TrustMetadataTraderTrustVariantQvrawz;
  /**
   * Computed, owned by trader_trade_daily_rollups (in_scope_volume_total) and dated by
   * traders.last_synced, since 2026-10-27 (#29830).
   */
  totalVolume: TrustMetadataTraderTrustVariantFgmfgx;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  grade: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  score: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  forecastScore: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  forecastEvidence: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  rank: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  streakTier: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  strategy: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  categoryStrengths: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  quantMetrics: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  lastActive: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  syncedAt: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  syncStatus: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  categoryRecords: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  categorySkillModel: TrustMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderTrustTraderProperties: s.Shape<TraderTrustTrader> = {
  totalPnl: trustMetadataTraderTrustVariantNmifklInternalSchema,
  realizedPnl: trustMetadataTraderTrustInternalSchema,
  netTotalPnl: trustMetadataVariantOybernInternalSchema,
  pnlCorrection: s.optional(s.lazy(() => trustMetadataTraderTrustVariantYkhbucInternalSchema)),
  unrealizedPnl: trustMetadataInternalSchema,
  marketsTraded: trustMetadataTraderTrustVariantRetkzaInternalSchema,
  winRate: trustMetadataTraderTrustVariantHlytewInternalSchema,
  dailyWinRate: trustMetadataTraderTrustVariantQvrawzInternalSchema,
  totalVolume: trustMetadataTraderTrustVariantFgmfgxInternalSchema,
  grade: trustMetadataInternalSchema,
  score: trustMetadataInternalSchema,
  forecastScore: trustMetadataInternalSchema,
  forecastEvidence: trustMetadataInternalSchema,
  rank: trustMetadataInternalSchema,
  streakTier: trustMetadataInternalSchema,
  strategy: trustMetadataInternalSchema,
  categoryStrengths: trustMetadataInternalSchema,
  quantMetrics: trustMetadataInternalSchema,
  lastActive: trustMetadataInternalSchema,
  syncedAt: trustMetadataInternalSchema,
  syncStatus: trustMetadataInternalSchema,
  categoryRecords: trustMetadataInternalSchema,
  categorySkillModel: trustMetadataInternalSchema,
  _keysMap: {
    totalPnl: "total_pnl",
    realizedPnl: "realized_pnl",
    netTotalPnl: "net_total_pnl",
    pnlCorrection: "pnl_correction",
    unrealizedPnl: "unrealized_pnl",
    marketsTraded: "markets_traded",
    winRate: "win_rate",
    dailyWinRate: "daily_win_rate",
    totalVolume: "total_volume",
    forecastScore: "forecast_score",
    forecastEvidence: "forecast_evidence",
    streakTier: "streak_tier",
    categoryStrengths: "category_strengths",
    quantMetrics: "quant_metrics",
    lastActive: "last_active",
    syncedAt: "synced_at",
    syncStatus: "sync_status",
    categoryRecords: "category_records",
    categorySkillModel: "category_skill_model",
  },
};

export const traderTrustTraderInternalSchema: Schema<TraderTrustTrader> = s.object<TraderTrustTrader>(
  traderTrustTraderProperties,
  { additionalProperties: s.json() },
);

export const traderTrustTraderSchema: Schema<TraderTrustTrader> = s.lazySchema(() =>
  s.object<TraderTrustTrader>(
    {
      ...traderTrustTraderProperties,
      totalPnl: trustMetadataTraderTrustVariantNmifklSchema,
      realizedPnl: trustMetadataTraderTrustSchema,
      netTotalPnl: trustMetadataVariantOybernSchema,
      pnlCorrection: s.optional(s.lazy(() => trustMetadataTraderTrustVariantYkhbucSchema)),
      unrealizedPnl: trustMetadataSchema,
      marketsTraded: trustMetadataTraderTrustVariantRetkzaSchema,
      winRate: trustMetadataTraderTrustVariantHlytewSchema,
      dailyWinRate: trustMetadataTraderTrustVariantQvrawzSchema,
      totalVolume: trustMetadataTraderTrustVariantFgmfgxSchema,
      grade: trustMetadataSchema,
      score: trustMetadataSchema,
      forecastScore: trustMetadataSchema,
      forecastEvidence: trustMetadataSchema,
      rank: trustMetadataSchema,
      streakTier: trustMetadataSchema,
      strategy: trustMetadataSchema,
      categoryStrengths: trustMetadataSchema,
      quantMetrics: trustMetadataSchema,
      lastActive: trustMetadataSchema,
      syncedAt: trustMetadataSchema,
      syncStatus: trustMetadataSchema,
      categoryRecords: trustMetadataSchema,
      categorySkillModel: trustMetadataSchema,
    },
    { additionalProperties: s.json() },
  ),
);
