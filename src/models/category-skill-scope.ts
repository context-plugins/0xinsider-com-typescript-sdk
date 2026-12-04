import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CategorySkillScope = {
  ObservedGoldskyPrimaryTakerFill: "observed_goldsky_primary_taker_fill",
} as const;
export type CategorySkillScope = (typeof CategorySkillScope)[keyof typeof CategorySkillScope] | (string & {});

export const categorySkillScopeSchema: EnumSchema<CategorySkillScope> =
  s.enumOf<CategorySkillScope>(CategorySkillScope);
