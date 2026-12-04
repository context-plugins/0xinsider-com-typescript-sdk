import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * All-time trader grade; a separate axis from streak_tier. Led by realized profit on sports and
 * esports markets (the money actually banked, about 95 percent of the grade; since 2026-10-22, the
 * sports and esports share of the wallet's realized P&L), with forecasting calibration,
 * risk-adjusted returns, and consistency as the tie-breaker and proven-trader guardrails: any grade
 * above C requires verified net-positive realized profit on those markets, and the top grades also
 * require a real track record of resolved sports and esports markets plus a survivable drawdown.
 * Relative, so it drifts as the cohort moves. Omitted when the trader is Unranked (fewer than 5
 * markets, or too little verified record to cohort-rank).
 */
export const Grade0XinsiderComLeaderboardApi = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type Grade0XinsiderComLeaderboardApi =
  | (typeof Grade0XinsiderComLeaderboardApi)[keyof typeof Grade0XinsiderComLeaderboardApi]
  | (string & {});

export const grade0XinsiderComLeaderboardApiSchema: EnumSchema<Grade0XinsiderComLeaderboardApi> =
  s.enumOf<Grade0XinsiderComLeaderboardApi>(Grade0XinsiderComLeaderboardApi);
