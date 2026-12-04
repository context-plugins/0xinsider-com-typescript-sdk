import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusMarketSnapshotFreshnessSchema,
  type StatusMarketSnapshotFreshness,
} from "./status-market-snapshot-freshness.js";

/**
 * Freshness requires the dedicated two-second post-publication marker to match the retained vintage
 * and non-invalidated data timestamp; timestamp presence alone is insufficient. as_of records
 * compute start, so stale_after_s is omitted rather than implying as_of plus two seconds. Missing
 * membership is not_live only in a fresh source; stale membership remains stale and unreadable
 * source data is unavailable. Repeated lookups reuse the shared payload and typed index for an
 * unchanged generation.
 */
export type MarketSnapshotFreshnessFreshness = {
  status: StatusMarketSnapshotFreshness;
  source: string;
  asOf?: Date;
  /**
   * Age-relative freshness bound when known. Omitted for live_sports: its as_of records compute
   * start, while its two-second freshness marker starts at publication.
   */
  staleAfterS?: number;
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketSnapshotFreshnessFreshnessSchema: Schema<MarketSnapshotFreshnessFreshness> =
  s.object<MarketSnapshotFreshnessFreshness>(
    {
      status: statusMarketSnapshotFreshnessSchema,
      source: s.string(),
      asOf: s.optional(s.dateTime()),
      staleAfterS: s.optional(s.int()),
      reason: s.optional(s.string()),
      _keysMap: {
        asOf: "as_of",
        staleAfterS: "stale_after_s",
      },
    },
    { additionalProperties: s.json() },
  );
