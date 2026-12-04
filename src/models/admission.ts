import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Echoes the opt-in admission rule a request named; omitted on a default read. When present, data,
 * funnel, coverage, degraded and degradation_reasons describe that selection, not the default one.
 */
export const Admission = {
  MostHeld48H: "most_held_48h",
} as const;
export type Admission = (typeof Admission)[keyof typeof Admission] | (string & {});

export const admissionSchema: EnumSchema<Admission> = s.enumOf<Admission>(Admission);
