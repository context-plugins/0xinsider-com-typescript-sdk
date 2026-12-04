import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceCoverageSchema, type SourceCoverage } from "./source-coverage.js";
import { statusLiveSchema, type StatusLive } from "./status-live.js";

/**
 * Forward-only category evidence from observed Polymarket taker fills. Status is category
 * eligibility, not a global letter grade or a guarantee of positive edge. Scores are probability
 * differences. Unknown and degraded rows withhold scores. Coverage is partial; observation counts
 * are not lifetime market counts.
 */
export type CategorySkillV2 = {
  status: StatusLive;
  modelVersion: string;
  taxonomyVersion: string | null;
  /** @default "polymarket" */
  platform?: "polymarket";
  /** @default "observed_goldsky_primary_taker_fill" */
  scope?: "observed_goldsky_primary_taker_fill";
  sourceCoverage: SourceCoverage;
  canonicalCategory: string;
  asOf: Date;
  sourceLastSuccessAt: Date | null;
  observationStartedAt: Date;
  latestObservationAt: Date | null;
  independentEventCount: number;
  resolvedConditionCount: number;
  unresolvedObservationCount: number;
  edgeMean: number | null;
  edgeSd: number | null;
  edgeSe: number | null;
  edgeLower95: number | null;
  brierEventAvg: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const categorySkillV2Properties: s.Shape<CategorySkillV2> = {
  status: statusLiveSchema,
  modelVersion: s.string(),
  taxonomyVersion: s.nullable(s.string()),
  platform: s.defaulted(s.literal("polymarket"), "polymarket"),
  scope: s.defaulted(s.literal("observed_goldsky_primary_taker_fill"), "observed_goldsky_primary_taker_fill"),
  sourceCoverage: sourceCoverageSchema,
  canonicalCategory: s.string(),
  asOf: s.dateTime(),
  sourceLastSuccessAt: s.nullable(s.dateTime()),
  observationStartedAt: s.dateTime(),
  latestObservationAt: s.nullable(s.dateTime()),
  independentEventCount: s.int(),
  resolvedConditionCount: s.int(),
  unresolvedObservationCount: s.int(),
  edgeMean: s.nullable(s.float64()),
  edgeSd: s.nullable(s.float64()),
  edgeSe: s.nullable(s.float64()),
  edgeLower95: s.nullable(s.float64()),
  brierEventAvg: s.nullable(s.float64()),
  _keysMap: {
    modelVersion: "model_version",
    taxonomyVersion: "taxonomy_version",
    sourceCoverage: "source_coverage",
    canonicalCategory: "canonical_category",
    asOf: "as_of",
    sourceLastSuccessAt: "source_last_success_at",
    observationStartedAt: "observation_started_at",
    latestObservationAt: "latest_observation_at",
    independentEventCount: "independent_event_count",
    resolvedConditionCount: "resolved_condition_count",
    unresolvedObservationCount: "unresolved_observation_count",
    edgeMean: "edge_mean",
    edgeSd: "edge_sd",
    edgeSe: "edge_se",
    edgeLower95: "edge_lower_95",
    brierEventAvg: "brier_event_avg",
  },
};

export const categorySkillV2InternalSchema: Schema<CategorySkillV2> = s.object<CategorySkillV2>(
  categorySkillV2Properties,
  { additionalProperties: s.json() },
);

export const categorySkillV2Schema: Schema<CategorySkillV2> = s.lazySchema(() =>
  s.object<CategorySkillV2>(
    {
      ...categorySkillV2Properties,
      independentEventCount: s.int().check(s.gte(0)),
      resolvedConditionCount: s.int().check(s.gte(0)),
      unresolvedObservationCount: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
