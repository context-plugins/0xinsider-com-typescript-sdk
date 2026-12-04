import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OutcomeSide = {
  Yes: "yes",
  No: "no",
} as const;
export type OutcomeSide = (typeof OutcomeSide)[keyof typeof OutcomeSide] | (string & {});

export const outcomeSideSchema: EnumSchema<OutcomeSide> = s.enumOf<OutcomeSide>(OutcomeSide);
