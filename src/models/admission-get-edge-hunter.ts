import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AdmissionGetEdgeHunter = {
  MostHeld48H: "most_held_48h",
} as const;
export type AdmissionGetEdgeHunter =
  | (typeof AdmissionGetEdgeHunter)[keyof typeof AdmissionGetEdgeHunter]
  | (string & {});

export const admissionGetEdgeHunterSchema: EnumSchema<AdmissionGetEdgeHunter> =
  s.enumOf<AdmissionGetEdgeHunter>(AdmissionGetEdgeHunter);
