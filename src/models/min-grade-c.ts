import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MinGradeC = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type MinGradeC = (typeof MinGradeC)[keyof typeof MinGradeC] | (string & {});

export const minGradeCSchema: EnumSchema<MinGradeC> = s.enumOf<MinGradeC>(MinGradeC);
