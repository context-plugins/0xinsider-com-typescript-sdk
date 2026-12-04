import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Normalized immutable request; [from, to), maximum 31 days; min_size rounded to cents like durable
 * replay.
 */
export type WhaleDatasetFilters = {
  from: Date;
  to: Date;
  conditionId: string | null;
  minSizeCents: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whaleDatasetFiltersProperties: s.Shape<WhaleDatasetFilters> = {
  from: s.dateTime(),
  to: s.dateTime(),
  conditionId: s.nullable(s.string()),
  minSizeCents: s.nullable(s.int()),
  _keysMap: {
    conditionId: "condition_id",
    minSizeCents: "min_size_cents",
  },
};

export const whaleDatasetFiltersInternalSchema: Schema<WhaleDatasetFilters> = s.object<WhaleDatasetFilters>(
  whaleDatasetFiltersProperties,
  { additionalProperties: s.json() },
);

export const whaleDatasetFiltersSchema: Schema<WhaleDatasetFilters> = s.lazySchema(() =>
  s.object<WhaleDatasetFilters>(
    {
      ...whaleDatasetFiltersProperties,
      minSizeCents: s.nullable(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
