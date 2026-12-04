import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Source cohort or additive projection view. emerging_pile is projected from wider_holder after
 * source computation, overlaps its funnel denominator, and uses the source row's directional
 * evidence.
 */
export const Cohort = {
  WiderHolder: "wider_holder",
  InPlay: "in_play",
  EmergingPile: "emerging_pile",
} as const;
export type Cohort = (typeof Cohort)[keyof typeof Cohort] | (string & {});

export const cohortSchema: EnumSchema<Cohort> = s.enumOf<Cohort>(Cohort);
