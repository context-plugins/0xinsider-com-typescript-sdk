import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The grade the trader held when the trade happened, from recorded grade history (recorded from
 * 2026-09-19T23:00Z). Null unless grade_at_trade_status is graded. Never today's grade projected
 * backward.
 */
export const GradeAtTrade = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type GradeAtTrade = (typeof GradeAtTrade)[keyof typeof GradeAtTrade] | (string & {});

export const gradeAtTradeSchema: EnumSchema<GradeAtTrade> = s.enumOf<GradeAtTrade>(GradeAtTrade);
