import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * graded has a proven grade; ungraded is a proven null grade; unknown has no valid historical
 * observation.
 */
export const StatusTraderGradeAt = {
  Graded: "graded",
  Ungraded: "ungraded",
  Unknown: "unknown",
} as const;
export type StatusTraderGradeAt =
  | (typeof StatusTraderGradeAt)[keyof typeof StatusTraderGradeAt]
  | (string & {});

export const statusTraderGradeAtSchema: EnumSchema<StatusTraderGradeAt> =
  s.enumOf<StatusTraderGradeAt>(StatusTraderGradeAt);
