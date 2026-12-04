import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  whaleDatasetContinuationSchema,
  type WhaleDatasetContinuation,
} from "./whale-dataset-continuation.js";
import {
  whaleDatasetFiltersInternalSchema,
  whaleDatasetFiltersSchema,
  type WhaleDatasetFilters,
} from "./whale-dataset-filters.js";

export type WhaleDatasetGeneration = {
  /** @default "whale_dataset_v1" */
  datasetSchemaVersion?: "whale_dataset_v1";
  id: string;
  selectedAt: Date;
  /** @default "repeatable_read_commit_horizon" */
  consistency?: "repeatable_read_commit_horizon";
  /**
   * Normalized immutable request; [from, to), maximum 31 days; min_size rounded to cents like
   * durable replay.
   */
  filters: WhaleDatasetFilters;
  /**
   * All snapshot rows have a writer xid strictly below this closed visibility horizon. Decimal
   * string preserves integer precision.
   */
  commitHorizonXid: string;
  continuation: WhaleDatasetContinuation;
  /** @default "whale_alerts" */
  source?: "whale_alerts";
  /**
   * Best-effort detected whale alerts only; not all provider fills. No trader or market enrichment.
   */
  coverage: string;
  expiresAt: Date;
  extractionElapsedMs: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whaleDatasetGenerationProperties: s.Shape<WhaleDatasetGeneration> = {
  datasetSchemaVersion: s.defaulted(s.literal("whale_dataset_v1"), "whale_dataset_v1"),
  id: s.string(),
  selectedAt: s.dateTime(),
  consistency: s.defaulted(s.literal("repeatable_read_commit_horizon"), "repeatable_read_commit_horizon"),
  filters: whaleDatasetFiltersInternalSchema,
  commitHorizonXid: s.string(),
  continuation: whaleDatasetContinuationSchema,
  source: s.defaulted(s.literal("whale_alerts"), "whale_alerts"),
  coverage: s.string(),
  expiresAt: s.dateTime(),
  extractionElapsedMs: s.int(),
  _keysMap: {
    datasetSchemaVersion: "dataset_schema_version",
    selectedAt: "selected_at",
    commitHorizonXid: "commit_horizon_xid",
    expiresAt: "expires_at",
    extractionElapsedMs: "extraction_elapsed_ms",
  },
};

export const whaleDatasetGenerationInternalSchema: Schema<WhaleDatasetGeneration> =
  s.object<WhaleDatasetGeneration>(whaleDatasetGenerationProperties, { additionalProperties: s.json() });

export const whaleDatasetGenerationSchema: Schema<WhaleDatasetGeneration> = s.lazySchema(() =>
  s.object<WhaleDatasetGeneration>(
    {
      ...whaleDatasetGenerationProperties,
      filters: whaleDatasetFiltersSchema,
      extractionElapsedMs: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
