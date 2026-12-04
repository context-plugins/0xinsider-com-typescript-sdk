import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The provider status folded onto one vocabulary across leagues. unknown means the provider sent a
 * value this API has no meaning for; provider_status keeps that value verbatim. Omitted when no
 * live-score frame carries a status.
 */
export const MatchStatus = {
  Scheduled: "scheduled",
  InProgress: "in_progress",
  Halftime: "halftime",
  PenaltyShootout: "penalty_shootout",
  Delayed: "delayed",
  Suspended: "suspended",
  Final: "final",
  FinalOvertime: "final_overtime",
  FinalShootout: "final_shootout",
  Awarded: "awarded",
  Forfeit: "forfeit",
  NotNecessary: "not_necessary",
  Postponed: "postponed",
  Cancelled: "cancelled",
  Unknown: "unknown",
} as const;
export type MatchStatus = (typeof MatchStatus)[keyof typeof MatchStatus] | (string & {});

export const matchStatusSchema: EnumSchema<MatchStatus> = s.enumOf<MatchStatus>(MatchStatus);
