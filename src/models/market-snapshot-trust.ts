import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustMetadataInternalSchema, trustMetadataSchema, type TrustMetadata } from "./trust-metadata.js";

/**
 * Price and spread trust metadata returned only when GET /api/v1/market/{condition_id}/snapshot
 * includes expand=trust.
 */
export type MarketSnapshotTrust = {
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  currentPrice: TrustMetadata;
  /**
   * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
   * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
   * represented with explicit metadata instead of fabricated zeros or empty arrays.
   */
  spreadBps: TrustMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const marketSnapshotTrustProperties: s.Shape<MarketSnapshotTrust> = {
  currentPrice: trustMetadataInternalSchema,
  spreadBps: trustMetadataInternalSchema,
  _keysMap: {
    currentPrice: "current_price",
    spreadBps: "spread_bps",
  },
};

export const marketSnapshotTrustInternalSchema: Schema<MarketSnapshotTrust> = s.object<MarketSnapshotTrust>(
  marketSnapshotTrustProperties,
  { additionalProperties: s.json() },
);

export const marketSnapshotTrustSchema: Schema<MarketSnapshotTrust> = s.lazySchema(() =>
  s.object<MarketSnapshotTrust>(
    {
      ...marketSnapshotTrustProperties,
      currentPrice: trustMetadataSchema,
      spreadBps: trustMetadataSchema,
    },
    { additionalProperties: s.json() },
  ),
);
