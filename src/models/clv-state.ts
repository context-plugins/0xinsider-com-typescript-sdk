import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Aggregate CLV state. Counts remain available for mixed measured/pending/unavailable populations.
 */
export const ClvState = {
  Measured: "measured",
  Pending: "pending",
  Unavailable: "unavailable",
  NotApplicable: "not_applicable",
  None: "none",
} as const;
export type ClvState = (typeof ClvState)[keyof typeof ClvState] | (string & {});

export const clvStateSchema: EnumSchema<ClvState> = s.enumOf<ClvState>(ClvState);
