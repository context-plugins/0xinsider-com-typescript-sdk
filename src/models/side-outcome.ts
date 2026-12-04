import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SideOutcome = {
  Yes: "yes",
  No: "no",
} as const;
export type SideOutcome = (typeof SideOutcome)[keyof typeof SideOutcome] | (string & {});

export const sideOutcomeSchema: EnumSchema<SideOutcome> = s.enumOf<SideOutcome>(SideOutcome);
