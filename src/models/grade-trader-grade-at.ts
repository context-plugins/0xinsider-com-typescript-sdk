import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Grade only when status is graded; null otherwise. */
export const GradeTraderGradeAt = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type GradeTraderGradeAt = (typeof GradeTraderGradeAt)[keyof typeof GradeTraderGradeAt] | (string & {});

export const gradeTraderGradeAtSchema: EnumSchema<GradeTraderGradeAt> =
  s.enumOf<GradeTraderGradeAt>(GradeTraderGradeAt);
