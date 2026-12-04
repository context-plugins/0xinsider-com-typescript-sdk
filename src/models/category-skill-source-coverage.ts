import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CategorySkillSourceCoverage = {
  PartialWhaleThresholdFills: "partial_whale_threshold_fills",
  GradedWalletFills: "graded_wallet_fills",
} as const;
export type CategorySkillSourceCoverage =
  | (typeof CategorySkillSourceCoverage)[keyof typeof CategorySkillSourceCoverage]
  | (string & {});

export const categorySkillSourceCoverageSchema: EnumSchema<CategorySkillSourceCoverage> =
  s.enumOf<CategorySkillSourceCoverage>(CategorySkillSourceCoverage);
