import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether that half had a source body at all. not_applicable means the sport has no configured
 * source for that half.
 */
export const SourceAvailability = {
  Available: "available",
  Unavailable: "unavailable",
  NotApplicable: "not_applicable",
} as const;
export type SourceAvailability = (typeof SourceAvailability)[keyof typeof SourceAvailability] | (string & {});

export const sourceAvailabilitySchema: EnumSchema<SourceAvailability> =
  s.enumOf<SourceAvailability>(SourceAvailability);
