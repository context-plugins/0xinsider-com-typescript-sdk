import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Hot-streak tier (trailing-7d cross-sectional percentile). Omitted when there is no recent
 * activity.
 */
export const StreakTier = {
  Hot: "hot",
  Rising: "rising",
  Neutral: "neutral",
  Cooling: "cooling",
  Cold: "cold",
} as const;
export type StreakTier = (typeof StreakTier)[keyof typeof StreakTier] | (string & {});

export const streakTierSchema: EnumSchema<StreakTier> = s.enumOf<StreakTier>(StreakTier);
