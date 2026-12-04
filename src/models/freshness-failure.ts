import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataQualityStatusSchema, type DataQualityStatus } from "./data-quality-status.js";

export type FreshnessFailure = {
  /** The caller's requested whole-response freshness ceiling in seconds. */
  maxAgeS: number;
  /** Age in seconds of the oldest stored data_quality.as_of clock, when one is available. */
  actualAgeS?: number;
  /** The oldest stored data-quality clock used to calculate actual_age_s, when one is available. */
  asOf?: Date;
  /** The trader body's whole-response data-quality status. Only fresh can satisfy max_age_s. */
  dataQualityStatus: DataQualityStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const freshnessFailureProperties: s.Shape<FreshnessFailure> = {
  maxAgeS: s.int(),
  actualAgeS: s.optional(s.int()),
  asOf: s.optional(s.dateTime()),
  dataQualityStatus: dataQualityStatusSchema,
  _keysMap: {
    maxAgeS: "max_age_s",
    actualAgeS: "actual_age_s",
    asOf: "as_of",
    dataQualityStatus: "data_quality_status",
  },
};

export const freshnessFailureInternalSchema: Schema<FreshnessFailure> = s.object<FreshnessFailure>(
  freshnessFailureProperties,
  { additionalProperties: s.json() },
);

export const freshnessFailureSchema: Schema<FreshnessFailure> = s.lazySchema(() =>
  s.object<FreshnessFailure>(
    {
      ...freshnessFailureProperties,
      maxAgeS: s.int().check(s.gte(0)),
      actualAgeS: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
