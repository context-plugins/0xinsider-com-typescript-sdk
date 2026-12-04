import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whole filtered snapshot category-evidence status before pagination. Operational live always
 * remains partial source coverage.
 */
export const CategorySkillSource = {
  Live: "live",
  Partial: "partial",
  Degraded: "degraded",
  Unavailable: "unavailable",
} as const;
export type CategorySkillSource =
  | (typeof CategorySkillSource)[keyof typeof CategorySkillSource]
  | (string & {});

export const categorySkillSourceSchema: EnumSchema<CategorySkillSource> =
  s.enumOf<CategorySkillSource>(CategorySkillSource);
