import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MinGrade = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type MinGrade = (typeof MinGrade)[keyof typeof MinGrade] | (string & {});

export const minGradeSchema: EnumSchema<MinGrade> = s.enumOf<MinGrade>(MinGrade);
