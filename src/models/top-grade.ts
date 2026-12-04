import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TopGrade = {
  S: "S",
  A: "A",
  B: "B",
} as const;
export type TopGrade = (typeof TopGrade)[keyof typeof TopGrade] | (string & {});

export const topGradeSchema: EnumSchema<TopGrade> = s.enumOf<TopGrade>(TopGrade);
