import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The grade before the move. Never equal to `new_grade`. */
export const OldGrade = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type OldGrade = (typeof OldGrade)[keyof typeof OldGrade] | (string & {});

export const oldGradeSchema: EnumSchema<OldGrade> = s.enumOf<OldGrade>(OldGrade);
