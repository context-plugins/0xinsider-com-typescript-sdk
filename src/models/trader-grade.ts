import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TraderGrade = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type TraderGrade = (typeof TraderGrade)[keyof typeof TraderGrade] | (string & {});

export const traderGradeSchema: EnumSchema<TraderGrade> = s.enumOf<TraderGrade>(TraderGrade);
