import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CohortGetEdgeHunter = {
  WiderHolder: "wider_holder",
  InPlay: "in_play",
  EmergingPile: "emerging_pile",
} as const;
export type CohortGetEdgeHunter =
  | (typeof CohortGetEdgeHunter)[keyof typeof CohortGetEdgeHunter]
  | (string & {});

export const cohortGetEdgeHunterSchema: EnumSchema<CohortGetEdgeHunter> =
  s.enumOf<CohortGetEdgeHunter>(CohortGetEdgeHunter);
