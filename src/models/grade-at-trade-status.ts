import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * graded: grade_at_trade holds the recorded grade. ungraded: the trader was recorded without a
 * grade at that moment. unknown: no record covers the moment, which is every trade before
 * 2026-09-19T23:00Z and a trade that fell between a grade change and its confirmation. unknown
 * never means ungraded.
 */
export const GradeAtTradeStatus = {
  Graded: "graded",
  Ungraded: "ungraded",
  Unknown: "unknown",
} as const;
export type GradeAtTradeStatus = (typeof GradeAtTradeStatus)[keyof typeof GradeAtTradeStatus] | (string & {});

export const gradeAtTradeStatusSchema: EnumSchema<GradeAtTradeStatus> =
  s.enumOf<GradeAtTradeStatus>(GradeAtTradeStatus);
