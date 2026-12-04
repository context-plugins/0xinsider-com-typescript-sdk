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
 * Deprecated since 2026-10-27 and never sent: it was present only with pnl.correction, which is
 * retired (#29830).
 */
export type TrustMetadataTraderTrustVariantYkhbuc = {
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

const trustMetadataTraderTrustVariantYkhbucProperties: s.Shape<TrustMetadataTraderTrustVariantYkhbuc> = {
  source: trustSourceSchema,
  freshness: trustFreshnessInternalSchema,
  reconciliation: trustReconciliationSchema,
  completeness: trustCompletenessSchema,
};

export const trustMetadataTraderTrustVariantYkhbucInternalSchema: Schema<TrustMetadataTraderTrustVariantYkhbuc> =
  s.object<TrustMetadataTraderTrustVariantYkhbuc>(trustMetadataTraderTrustVariantYkhbucProperties, {
    additionalProperties: s.json(),
  });

export const trustMetadataTraderTrustVariantYkhbucSchema: Schema<TrustMetadataTraderTrustVariantYkhbuc> =
  s.lazySchema(() =>
    s.object<TrustMetadataTraderTrustVariantYkhbuc>(
      {
        ...trustMetadataTraderTrustVariantYkhbucProperties,
        freshness: trustFreshnessSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
