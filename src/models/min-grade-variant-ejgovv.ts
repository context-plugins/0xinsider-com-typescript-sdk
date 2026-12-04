import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MinGradeVariantEjgovv = {
  S: "S",
  A: "A",
  B: "B",
} as const;
export type MinGradeVariantEjgovv =
  | (typeof MinGradeVariantEjgovv)[keyof typeof MinGradeVariantEjgovv]
  | (string & {});

export const minGradeVariantEjgovvSchema: EnumSchema<MinGradeVariantEjgovv> =
  s.enumOf<MinGradeVariantEjgovv>(MinGradeVariantEjgovv);
