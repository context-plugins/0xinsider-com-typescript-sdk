import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusTrustFreshnessSchema, type StatusTrustFreshness } from "./status-trust-freshness.js";

/**
 * Freshness metadata for a trust-critical value. This is separate from transport cache fields in
 * ResponseMeta.
 */
export type TrustFreshness = {
  status: StatusTrustFreshness;
  asOf?: Date;
  maxAgeS?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trustFreshnessProperties: s.Shape<TrustFreshness> = {
  status: statusTrustFreshnessSchema,
  asOf: s.optional(s.dateTime()),
  maxAgeS: s.optional(s.int()),
  _keysMap: {
    asOf: "as_of",
    maxAgeS: "max_age_s",
  },
};

export const trustFreshnessInternalSchema: Schema<TrustFreshness> = s.object<TrustFreshness>(
  trustFreshnessProperties,
  { additionalProperties: s.json() },
);

export const trustFreshnessSchema: Schema<TrustFreshness> = s.lazySchema(() =>
  s.object<TrustFreshness>(
    {
      ...trustFreshnessProperties,
      maxAgeS: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
