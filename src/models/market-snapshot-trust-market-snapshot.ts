import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustMetadataInternalSchema, trustMetadataSchema, type TrustMetadata } from "./trust-metadata.js";

/**
 * Price and spread trust metadata. Present only when expand=trust or expand[]=trust is requested.
 */
export type MarketSnapshotTrustMarketSnapshot = {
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

const marketSnapshotTrustMarketSnapshotProperties: s.Shape<MarketSnapshotTrustMarketSnapshot> = {
  currentPrice: trustMetadataInternalSchema,
  spreadBps: trustMetadataInternalSchema,
  _keysMap: {
    currentPrice: "current_price",
    spreadBps: "spread_bps",
  },
};

export const marketSnapshotTrustMarketSnapshotInternalSchema: Schema<MarketSnapshotTrustMarketSnapshot> =
  s.object<MarketSnapshotTrustMarketSnapshot>(marketSnapshotTrustMarketSnapshotProperties, {
    additionalProperties: s.json(),
  });

export const marketSnapshotTrustMarketSnapshotSchema: Schema<MarketSnapshotTrustMarketSnapshot> =
  s.lazySchema(() =>
    s.object<MarketSnapshotTrustMarketSnapshot>(
      {
        ...marketSnapshotTrustMarketSnapshotProperties,
        currentPrice: trustMetadataSchema,
        spreadBps: trustMetadataSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
