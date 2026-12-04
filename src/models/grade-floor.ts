import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Minimum trader grade included in the flow. */
export const GradeFloor = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type GradeFloor = (typeof GradeFloor)[keyof typeof GradeFloor] | (string & {});

export const gradeFloorSchema: EnumSchema<GradeFloor> = s.enumOf<GradeFloor>(GradeFloor);
