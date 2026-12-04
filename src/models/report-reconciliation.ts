import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportReconciliation = {
  /** @default "local_whale_activity_volume" */
  volumeKind?: "local_whale_activity_volume";
  /**
   * Where the whale volume in this report is read from: the column name
   * `whale_alerts.usdc_notional_num`, followed in parentheses by the reconciliation note the server
   * attaches to it. The server has always sent the note with the name, so this is not a bare
   * constant; match on the prefix, not the whole string.
   */
  whaleVolumeSource: string;
  notes: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportReconciliationSchema: Schema<ReportReconciliation> = s.object<ReportReconciliation>(
  {
    volumeKind: s.defaulted(s.literal("local_whale_activity_volume"), "local_whale_activity_volume"),
    whaleVolumeSource: s.string(),
    notes: s.string(),
    _keysMap: {
      volumeKind: "volume_kind",
      whaleVolumeSource: "whale_volume_source",
    },
  },
  { additionalProperties: s.json() },
);
