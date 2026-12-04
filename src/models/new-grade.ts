import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NewGrade = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type NewGrade = (typeof NewGrade)[keyof typeof NewGrade] | (string & {});

export const newGradeSchema: EnumSchema<NewGrade> = s.enumOf<NewGrade>(NewGrade);
