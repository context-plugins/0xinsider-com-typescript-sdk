import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustCompletenessSchema, type TrustCompleteness } from "./trust-completeness.js";
import {
  trustFreshnessInternalSchema,
  trustFreshnessSchema,
  type TrustFreshness,
} from "./trust-freshness.js";
import { trustReconciliationSchema, type TrustReconciliation } from "./trust-reconciliation.js";
import { trustSourceSchema, type TrustSource } from "./trust-source.js";

/**
 * Shared source/freshness/reconciliation/completeness metadata for public API values that may be
 * cached, stale, partial, computed, or provider-unavailable. Unavailable provider values must be
 * represented with explicit metadata instead of fabricated zeros or empty arrays.
 */
export type TrustMetadata = {
  /**
   * Source metadata for a trust-critical value. Providers and DB/read models own business truth;
   * clients should not infer missing provider facts from titles, slugs, zeros, or empty arrays.
   */
  source: TrustSource;
  /**
   * Freshness metadata for a trust-critical value. This is separate from transport cache fields in
   * ResponseMeta.
   */
  freshness: TrustFreshness;
  /** How provider-owned facts were reconciled with stored/read-model values. */
  reconciliation: TrustReconciliation;
  /** Whether the described value or result set is complete for its stated contract. */
  completeness: TrustCompleteness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trustMetadataProperties: s.Shape<TrustMetadata> = {
  source: trustSourceSchema,
  freshness: trustFreshnessInternalSchema,
  reconciliation: trustReconciliationSchema,
  completeness: trustCompletenessSchema,
};

export const trustMetadataInternalSchema: Schema<TrustMetadata> = s.object<TrustMetadata>(
  trustMetadataProperties,
  { additionalProperties: s.json() },
);

export const trustMetadataSchema: Schema<TrustMetadata> = s.lazySchema(() =>
  s.object<TrustMetadata>(
    {
      ...trustMetadataProperties,
      freshness: trustFreshnessSchema,
    },
    { additionalProperties: s.json() },
  ),
);
