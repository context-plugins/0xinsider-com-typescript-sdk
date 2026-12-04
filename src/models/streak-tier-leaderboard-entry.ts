import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Hot-streak tier (trailing-7d cross-sectional percentile); a separate axis from the all-time
 * grade. Omitted when there is no recent activity.
 */
export const StreakTierLeaderboardEntry = {
  Hot: "hot",
  Rising: "rising",
  Neutral: "neutral",
  Cooling: "cooling",
  Cold: "cold",
} as const;
export type StreakTierLeaderboardEntry =
  | (typeof StreakTierLeaderboardEntry)[keyof typeof StreakTierLeaderboardEntry]
  | (string & {});

export const streakTierLeaderboardEntrySchema: EnumSchema<StreakTierLeaderboardEntry> =
  s.enumOf<StreakTierLeaderboardEntry>(StreakTierLeaderboardEntry);
