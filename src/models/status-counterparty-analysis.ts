import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusCounterpartyAnalysis = {
  Available: "available",
  Partial: "partial",
  Unavailable: "unavailable",
} as const;
export type StatusCounterpartyAnalysis =
  | (typeof StatusCounterpartyAnalysis)[keyof typeof StatusCounterpartyAnalysis]
  | (string & {});

export const statusCounterpartyAnalysisSchema: EnumSchema<StatusCounterpartyAnalysis> =
  s.enumOf<StatusCounterpartyAnalysis>(StatusCounterpartyAnalysis);
