import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MinGradeGetEventReplaySince = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type MinGradeGetEventReplaySince =
  | (typeof MinGradeGetEventReplaySince)[keyof typeof MinGradeGetEventReplaySince]
  | (string & {});

export const minGradeGetEventReplaySinceSchema: EnumSchema<MinGradeGetEventReplaySince> =
  s.enumOf<MinGradeGetEventReplaySince>(MinGradeGetEventReplaySince);
