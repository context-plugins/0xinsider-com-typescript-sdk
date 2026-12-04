import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether CLV applies. A visible resolved pick published after kickoff is not_applicable. */
export const ClvApplicability = {
  Applicable: "applicable",
  NotApplicable: "not_applicable",
} as const;
export type ClvApplicability = (typeof ClvApplicability)[keyof typeof ClvApplicability] | (string & {});

export const clvApplicabilitySchema: EnumSchema<ClvApplicability> =
  s.enumOf<ClvApplicability>(ClvApplicability);
