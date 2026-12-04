import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Grade = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type Grade = (typeof Grade)[keyof typeof Grade] | (string & {});

export const gradeSchema: EnumSchema<Grade> = s.enumOf<Grade>(Grade);
