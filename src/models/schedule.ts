import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** available when the provider supplied a kickoff. */
export const Schedule = {
  Available: "available",
  Unavailable: "unavailable",
} as const;
export type Schedule = (typeof Schedule)[keyof typeof Schedule] | (string & {});

export const scheduleSchema: EnumSchema<Schedule> = s.enumOf<Schedule>(Schedule);
