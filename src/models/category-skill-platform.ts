import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CategorySkillPlatform = {
  Polymarket: "polymarket",
} as const;
export type CategorySkillPlatform =
  | (typeof CategorySkillPlatform)[keyof typeof CategorySkillPlatform]
  | (string & {});

export const categorySkillPlatformSchema: EnumSchema<CategorySkillPlatform> =
  s.enumOf<CategorySkillPlatform>(CategorySkillPlatform);
