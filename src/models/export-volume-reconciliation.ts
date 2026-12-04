import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportVolumeReconciliation = {
  /**
   * Deprecated (#30499): always null since 2026-10-29. It held Polymarket's volume across every
   * market of the wallet, which reconciles nothing against the sports and esports
   * exported_activity_volume; the key stays so existing V1 clients keep parsing. Read
   * exported_activity_volume for the wallet's sports and esports volume.
   *
   * @deprecated
   */
  providerLifetimeVolume: number | null;
  /**
   * Volume in USD, buys and sells, in sports and esports markets, each fill's size times its price
   * with fees excluded, summed over the wallet's stored daily volume rows (from the fills 0xinsider
   * stores for the wallet): the export file's
   * summary.volume_reconciliation.exported_activity_volume, not the sum of its pnl[].total_volume,
   * which is null on a day the trade rollups do not cover. Never Polymarket's share count. Null
   * when any of those rows has no volume: a sum over the other days would be a partial subtotal.
   */
  exportedActivityVolume: number | null;
  /**
   * Cost basis in USD summed over the wallet's sports and esports markets, the markets section of
   * the export.
   */
  exportedMarketCostBasis: number;
  /**
   * Always null. provider_lifetime_volume covered every market and exported_activity_volume sports
   * and esports markets only, so their difference measured nothing; the field stays so existing
   * clients keep parsing the object.
   */
  providerActivityVolumeGap: number | null;
  /** Always null, for the same reason as provider_activity_volume_gap. */
  activityVolumeCoverage: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportVolumeReconciliationSchema: Schema<ExportVolumeReconciliation> =
  s.object<ExportVolumeReconciliation>(
    {
      providerLifetimeVolume: s.nullable(s.float64()),
      exportedActivityVolume: s.nullable(s.float64()),
      exportedMarketCostBasis: s.float64(),
      providerActivityVolumeGap: s.nullable(s.float64()),
      activityVolumeCoverage: s.nullable(s.float64()),
      _keysMap: {
        providerLifetimeVolume: "provider_lifetime_volume",
        exportedActivityVolume: "exported_activity_volume",
        exportedMarketCostBasis: "exported_market_cost_basis",
        providerActivityVolumeGap: "provider_activity_volume_gap",
        activityVolumeCoverage: "activity_volume_coverage",
      },
    },
    { additionalProperties: s.json() },
  );
