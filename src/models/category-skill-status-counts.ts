import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CategorySkillStatusCounts = {
  live: number;
  insufficient: number;
  stale: number;
  unknown: number;
  degraded: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const categorySkillStatusCountsProperties: s.Shape<CategorySkillStatusCounts> = {
  live: s.int(),
  insufficient: s.int(),
  stale: s.int(),
  unknown: s.int(),
  degraded: s.int(),
};

export const categorySkillStatusCountsInternalSchema: Schema<CategorySkillStatusCounts> =
  s.object<CategorySkillStatusCounts>(categorySkillStatusCountsProperties, {
    additionalProperties: s.json(),
  });

export const categorySkillStatusCountsSchema: Schema<CategorySkillStatusCounts> = s.lazySchema(() =>
  s.object<CategorySkillStatusCounts>(
    {
      ...categorySkillStatusCountsProperties,
      live: s.int().check(s.gte(0)),
      insufficient: s.int().check(s.gte(0)),
      stale: s.int().check(s.gte(0)),
      unknown: s.int().check(s.gte(0)),
      degraded: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
