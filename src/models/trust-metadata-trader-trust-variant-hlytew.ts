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
 * Computed, owned by trader_product_scope_records (win_rate) and dated by the record's computed_at,
 * since 2026-10-27 (#29830).
 */
export type TrustMetadataTraderTrustVariantHlytew = {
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

const trustMetadataTraderTrustVariantHlytewProperties: s.Shape<TrustMetadataTraderTrustVariantHlytew> = {
  source: trustSourceSchema,
  freshness: trustFreshnessInternalSchema,
  reconciliation: trustReconciliationSchema,
  completeness: trustCompletenessSchema,
};

export const trustMetadataTraderTrustVariantHlytewInternalSchema: Schema<TrustMetadataTraderTrustVariantHlytew> =
  s.object<TrustMetadataTraderTrustVariantHlytew>(trustMetadataTraderTrustVariantHlytewProperties, {
    additionalProperties: s.json(),
  });

export const trustMetadataTraderTrustVariantHlytewSchema: Schema<TrustMetadataTraderTrustVariantHlytew> =
  s.lazySchema(() =>
    s.object<TrustMetadataTraderTrustVariantHlytew>(
      {
        ...trustMetadataTraderTrustVariantHlytewProperties,
        freshness: trustFreshnessSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
