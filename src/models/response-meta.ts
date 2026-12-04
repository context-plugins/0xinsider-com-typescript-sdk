import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySkillPlatformSchema, type CategorySkillPlatform } from "./category-skill-platform.js";
import { categorySkillScopeSchema, type CategorySkillScope } from "./category-skill-scope.js";
import {
  categorySkillSourceCoverageSchema,
  type CategorySkillSourceCoverage,
} from "./category-skill-source-coverage.js";
import { categorySkillSourceSchema, type CategorySkillSource } from "./category-skill-source.js";
import {
  categorySkillStatusCountsInternalSchema,
  categorySkillStatusCountsSchema,
  type CategorySkillStatusCounts,
} from "./category-skill-status-counts.js";
import { directionalSourceSchema, type DirectionalSource } from "./directional-source.js";
import { rankingSourceSchema, type RankingSource } from "./ranking-source.js";

export type ResponseMeta = {
  /**
   * Unique request ID (req_ prefix). The same value as the X-Request-Id response header, the
   * request's usage accounting row and its log lines.
   */
  requestId: string;
  cached: boolean;
  /**
   * Cache age in seconds. Omitted when the response was not cached, and also when it was cached but
   * its age cannot be established (an entry stored before its cache carried a computed instant).
   * Never a placeholder: an unknown age is reported as no value rather than as the cache TTL.
   */
  cacheAgeS?: number;
  /**
   * Advisory request weight (relative compute cost). 1 for simple reads; higher for heavier
   * endpoints. Not a credit/price.
   */
  cost: number;
  /**
   * Committed PostgreSQL-owned leaderboard generation for the returned rows and cursor. Present on
   * GET /api/v1/leaderboard; omitted on endpoints that do not read this ranking.
   */
  rankingGeneration?: number;
  /**
   * Authoritative RFC3339 timestamp from cache_generations.updated_at for ranking_generation. It is
   * read in the same repeatable-read snapshot as the leaderboard rows and is not request time,
   * cache write time, or row insertion order.
   */
  rankingAsOf?: Date;
  /**
   * Directional evidence provenance for Edge Hunter signals collections. The default board carries
   * this provenance in data.directional_source and omits this optional meta field.
   */
  directionalSource?: DirectionalSource;
  /**
   * Ranking evidence provenance for Edge Hunter signals collections. The default board carries this
   * clock/provenance in data.ranking_source and omits this optional meta field.
   */
  rankingSource?: RankingSource;
  /**
   * Whole filtered snapshot category-evidence status before pagination. Operational live always
   * remains partial source coverage.
   */
  categorySkillSource?: CategorySkillSource;
  categorySkillModelVersion?: string;
  categorySkillTaxonomyVersion?: string;
  categorySkillPlatform?: CategorySkillPlatform;
  categorySkillScope?: CategorySkillScope;
  categorySkillSourceCoverage?: CategorySkillSourceCoverage;
  categorySkillObservationStartedAt?: Date;
  /**
   * Whole-model operational readiness captured with the category model snapshot. Present on
   * category-enriched responses even when the filtered signal list is empty. When true,
   * category_skill_source is degraded and Edge Hunter signals uses the shorter degraded cache TTL.
   */
  categorySkillModelOperationallyDegraded?: boolean;
  categorySkillStatusCounts?: CategorySkillStatusCounts;
  /**
   * SHA-256 of the funded signal membership/order/rank/cursor vector immediately before
   * category-skill enrichment. Edge Hunter signals view only.
   */
  categorySkillBasePayloadHash?: string;
  /**
   * Independent SHA-256 recomputation over the same base fields immediately after category-skill
   * enrichment. Equality with category_skill_base_payload_hash proves category-skill enrichment did
   * not change funded inputs. Edge Hunter signals view only.
   */
  categorySkillEnrichedBasePayloadHash?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const responseMetaProperties: s.Shape<ResponseMeta> = {
  requestId: s.string(),
  cached: s.boolean(),
  cacheAgeS: s.optional(s.int()),
  cost: s.int(),
  rankingGeneration: s.optional(s.int()),
  rankingAsOf: s.optional(s.dateTime()),
  directionalSource: s.optional(s.lazy(() => directionalSourceSchema)),
  rankingSource: s.optional(s.lazy(() => rankingSourceSchema)),
  categorySkillSource: s.optional(s.lazy(() => categorySkillSourceSchema)),
  categorySkillModelVersion: s.optional(s.string()),
  categorySkillTaxonomyVersion: s.optional(s.string()),
  categorySkillPlatform: s.optional(s.lazy(() => categorySkillPlatformSchema)),
  categorySkillScope: s.optional(s.lazy(() => categorySkillScopeSchema)),
  categorySkillSourceCoverage: s.optional(s.lazy(() => categorySkillSourceCoverageSchema)),
  categorySkillObservationStartedAt: s.optional(s.dateTime()),
  categorySkillModelOperationallyDegraded: s.optional(s.boolean()),
  categorySkillStatusCounts: s.optional(s.lazy(() => categorySkillStatusCountsInternalSchema)),
  categorySkillBasePayloadHash: s.optional(s.string()),
  categorySkillEnrichedBasePayloadHash: s.optional(s.string()),
  _keysMap: {
    requestId: "request_id",
    cacheAgeS: "cache_age_s",
    rankingGeneration: "ranking_generation",
    rankingAsOf: "ranking_as_of",
    directionalSource: "directional_source",
    rankingSource: "ranking_source",
    categorySkillSource: "category_skill_source",
    categorySkillModelVersion: "category_skill_model_version",
    categorySkillTaxonomyVersion: "category_skill_taxonomy_version",
    categorySkillPlatform: "category_skill_platform",
    categorySkillScope: "category_skill_scope",
    categorySkillSourceCoverage: "category_skill_source_coverage",
    categorySkillObservationStartedAt: "category_skill_observation_started_at",
    categorySkillModelOperationallyDegraded: "category_skill_model_operationally_degraded",
    categorySkillStatusCounts: "category_skill_status_counts",
    categorySkillBasePayloadHash: "category_skill_base_payload_hash",
    categorySkillEnrichedBasePayloadHash: "category_skill_enriched_base_payload_hash",
  },
};

export const responseMetaInternalSchema: Schema<ResponseMeta> = s.object<ResponseMeta>(
  responseMetaProperties,
  { additionalProperties: s.json() },
);

export const responseMetaSchema: Schema<ResponseMeta> = s.lazySchema(() =>
  s.object<ResponseMeta>(
    {
      ...responseMetaProperties,
      categorySkillStatusCounts: s.optional(s.lazy(() => categorySkillStatusCountsSchema)),
      categorySkillBasePayloadHash: s.optional(s.string().check(s.pattern("^[0-9a-f]{64}$"))),
      categorySkillEnrichedBasePayloadHash: s.optional(s.string().check(s.pattern("^[0-9a-f]{64}$"))),
    },
    { additionalProperties: s.json() },
  ),
);
