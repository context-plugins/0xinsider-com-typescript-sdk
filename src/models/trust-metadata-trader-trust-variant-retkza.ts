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
 * Computed, owned by trader_product_scope_records (markets) and dated by the record's computed_at,
 * since 2026-10-27 (#29830). For a wallet that traded no sports or esports market, which never gets
 * a record, owned by traders (last_synced), the completed sync that found none, and dated by it,
 * since 2026-10-29 (#30589, #30657; owned by traders (markets_traded) until #30657).
 */
export type TrustMetadataTraderTrustVariantRetkza = {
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

const trustMetadataTraderTrustVariantRetkzaProperties: s.Shape<TrustMetadataTraderTrustVariantRetkza> = {
  source: trustSourceSchema,
  freshness: trustFreshnessInternalSchema,
  reconciliation: trustReconciliationSchema,
  completeness: trustCompletenessSchema,
};

export const trustMetadataTraderTrustVariantRetkzaInternalSchema: Schema<TrustMetadataTraderTrustVariantRetkza> =
  s.object<TrustMetadataTraderTrustVariantRetkza>(trustMetadataTraderTrustVariantRetkzaProperties, {
    additionalProperties: s.json(),
  });

export const trustMetadataTraderTrustVariantRetkzaSchema: Schema<TrustMetadataTraderTrustVariantRetkza> =
  s.lazySchema(() =>
    s.object<TrustMetadataTraderTrustVariantRetkza>(
      {
        ...trustMetadataTraderTrustVariantRetkzaProperties,
        freshness: trustFreshnessSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
