import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceCoverageSchema, type SourceCoverage } from "./source-coverage.js";
import { statusLiveSchema, type StatusLive } from "./status-live.js";

/**
 * Existing aggregate category evidence copied from the same ranked snapshot. Read its status,
 * coverage and own clocks; it never changes admission or ordering and is not a predicted return.
 */
export type EdgeHunterCategorySkillEdgeHunterSignal = {
  status: StatusLive;
  modelVersion: string;
  taxonomyVersion: string | null;
  /** @default "polymarket" */
  platform?: "polymarket";
  /** @default "observed_goldsky_primary_taker_fill" */
  scope?: "observed_goldsky_primary_taker_fill";
  sourceCoverage: SourceCoverage;
  observationStartedAt: Date;
  asOf: Date;
  canonicalCategory: string | null;
  eligibleHolders: number;
  coveredHolders: number;
  backedSharpUsd: number | null;
  coveredBackedUsd: number | null;
  coveragePct: number | null;
  weightedEdgeMean: number | null;
  weightedHolderLowerMean: number | null;
  specialistBackedUsd: number | null;
  specialistBackedUsdPct: number | null;
  largestHolderBackedUsdPct: number | null;
  minimumHolderEventCount: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterCategorySkillEdgeHunterSignalProperties: s.Shape<EdgeHunterCategorySkillEdgeHunterSignal> = {
  status: statusLiveSchema,
  modelVersion: s.string(),
  taxonomyVersion: s.nullable(s.string()),
  platform: s.defaulted(s.literal("polymarket"), "polymarket"),
  scope: s.defaulted(s.literal("observed_goldsky_primary_taker_fill"), "observed_goldsky_primary_taker_fill"),
  sourceCoverage: sourceCoverageSchema,
  observationStartedAt: s.dateTime(),
  asOf: s.dateTime(),
  canonicalCategory: s.nullable(s.string()),
  eligibleHolders: s.int(),
  coveredHolders: s.int(),
  backedSharpUsd: s.nullable(s.float64()),
  coveredBackedUsd: s.nullable(s.float64()),
  coveragePct: s.nullable(s.float64()),
  weightedEdgeMean: s.nullable(s.float64()),
  weightedHolderLowerMean: s.nullable(s.float64()),
  specialistBackedUsd: s.nullable(s.float64()),
  specialistBackedUsdPct: s.nullable(s.float64()),
  largestHolderBackedUsdPct: s.nullable(s.float64()),
  minimumHolderEventCount: s.nullable(s.int()),
  _keysMap: {
    modelVersion: "model_version",
    taxonomyVersion: "taxonomy_version",
    sourceCoverage: "source_coverage",
    observationStartedAt: "observation_started_at",
    asOf: "as_of",
    canonicalCategory: "canonical_category",
    eligibleHolders: "eligible_holders",
    coveredHolders: "covered_holders",
    backedSharpUsd: "backed_sharp_usd",
    coveredBackedUsd: "covered_backed_usd",
    coveragePct: "coverage_pct",
    weightedEdgeMean: "weighted_edge_mean",
    weightedHolderLowerMean: "weighted_holder_lower_mean",
    specialistBackedUsd: "specialist_backed_usd",
    specialistBackedUsdPct: "specialist_backed_usd_pct",
    largestHolderBackedUsdPct: "largest_holder_backed_usd_pct",
    minimumHolderEventCount: "minimum_holder_event_count",
  },
};

export const edgeHunterCategorySkillEdgeHunterSignalInternalSchema: Schema<EdgeHunterCategorySkillEdgeHunterSignal> =
  s.object<EdgeHunterCategorySkillEdgeHunterSignal>(edgeHunterCategorySkillEdgeHunterSignalProperties, {
    additionalProperties: s.json(),
  });

export const edgeHunterCategorySkillEdgeHunterSignalSchema: Schema<EdgeHunterCategorySkillEdgeHunterSignal> =
  s.lazySchema(() =>
    s.object<EdgeHunterCategorySkillEdgeHunterSignal>(
      {
        ...edgeHunterCategorySkillEdgeHunterSignalProperties,
        eligibleHolders: s.int().check(s.gte(0)),
        coveredHolders: s.int().check(s.gte(0)),
        backedSharpUsd: s.nullable(s.float64().check(s.gte(0))),
        coveredBackedUsd: s.nullable(s.float64().check(s.gte(0))),
        coveragePct: s.nullable(s.float64().check(s.gte(0), s.lte(1))),
        weightedEdgeMean: s.nullable(s.float64().check(s.gte(-1), s.lte(1))),
        specialistBackedUsd: s.nullable(s.float64().check(s.gte(0))),
        specialistBackedUsdPct: s.nullable(s.float64().check(s.gte(0), s.lte(1))),
        largestHolderBackedUsdPct: s.nullable(s.float64().check(s.gte(0), s.lte(1))),
        minimumHolderEventCount: s.nullable(s.int().check(s.gte(0))),
      },
      { additionalProperties: s.json() },
    ),
  );
