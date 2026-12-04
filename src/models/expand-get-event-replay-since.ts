import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ExpandGetEventReplaySince = {
  Trade: "trade",
} as const;
export type ExpandGetEventReplaySince =
  | (typeof ExpandGetEventReplaySince)[keyof typeof ExpandGetEventReplaySince]
  | (string & {});

export const expandGetEventReplaySinceSchema: EnumSchema<ExpandGetEventReplaySince> =
  s.enumOf<ExpandGetEventReplaySince>(ExpandGetEventReplaySince);
