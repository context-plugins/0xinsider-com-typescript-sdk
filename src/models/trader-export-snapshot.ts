import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exportCompletenessInternalSchema,
  exportCompletenessSchema,
  type ExportCompleteness,
} from "./export-completeness.js";
import { exportCountsSchema, type ExportCounts } from "./export-counts.js";
import { exportSourceRangeSchema, type ExportSourceRange } from "./export-source-range.js";
import {
  exportVolumeReconciliationSchema,
  type ExportVolumeReconciliation,
} from "./export-volume-reconciliation.js";
import { largeExportPolicySchema, type LargeExportPolicy } from "./large-export-policy.js";

export type TraderExportSnapshot = {
  address: string;
  /**
   * The markets the export file's trades and markets sections hold: sports and esports markets
   * only. counts.exported_markets, counts.estimated_trade_rows, counts.estimated_size_mb,
   * reconciliation.exported_market_cost_basis and source_range.latest_trade_at and
   * latest_market_activity_at describe those markets, and reconciliation.exported_activity_volume
   * is the cash the wallet traded in sports and esports markets. source_range.first_pnl_date,
   * last_pnl_date and pnl_series_status and counts.pnl_days describe the file's pnl section, the
   * wallet's sports and esports realized P&L by day. completeness.sync_coverage is the wallet's
   * stored markets (its sports and esports markets since 2026-10-27, #29366) plus the markets of
   * other categories whose rows were deleted and counted (position_summary.markets_pruned on the
   * context) and those first traded since 2026-10-26, which are not stored and are counted as the
   * wallet syncs (position_summary.markets_unstored, #30165) and its combo markets, which
   * Polymarket counts and no position read lists (position_summary.markets_combo, #30218), over
   * Polymarket's count of every market it traded: both sides count every category, so a fully
   * synced wallet reads 1.0 and complete. A wallet with nothing stored and no pnl day is empty
   * whatever its coverage.
   *
   * @default "sports_esports_v1"
   */
  productScope?: "sports_esports_v1";
  generatedAt: Date;
  sourceRange: ExportSourceRange;
  completeness: ExportCompleteness;
  reconciliation: ExportVolumeReconciliation;
  counts: ExportCounts;
  largeExportPolicy: LargeExportPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderExportSnapshotProperties: s.Shape<TraderExportSnapshot> = {
  address: s.string(),
  productScope: s.defaulted(s.literal("sports_esports_v1"), "sports_esports_v1"),
  generatedAt: s.dateTime(),
  sourceRange: exportSourceRangeSchema,
  completeness: exportCompletenessInternalSchema,
  reconciliation: exportVolumeReconciliationSchema,
  counts: exportCountsSchema,
  largeExportPolicy: largeExportPolicySchema,
  _keysMap: {
    productScope: "product_scope",
    generatedAt: "generated_at",
    sourceRange: "source_range",
    largeExportPolicy: "large_export_policy",
  },
};

export const traderExportSnapshotInternalSchema: Schema<TraderExportSnapshot> =
  s.object<TraderExportSnapshot>(traderExportSnapshotProperties, { additionalProperties: s.json() });

export const traderExportSnapshotSchema: Schema<TraderExportSnapshot> = s.lazySchema(() =>
  s.object<TraderExportSnapshot>(
    {
      ...traderExportSnapshotProperties,
      completeness: exportCompletenessSchema,
    },
    { additionalProperties: s.json() },
  ),
);
