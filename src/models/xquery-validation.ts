import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XQueryValidation = {
  Strict: "strict",
} as const;
export type XQueryValidation = (typeof XQueryValidation)[keyof typeof XQueryValidation] | (string & {});

export const xQueryValidationSchema: EnumSchema<XQueryValidation> =
  s.enumOf<XQueryValidation>(XQueryValidation);
