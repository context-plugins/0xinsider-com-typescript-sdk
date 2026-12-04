import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Canonical sport bucket (e.g. Basketball, Tennis); null when the raw category has no canonical
 * mapping.
 */
export const CategoryEdgeHunterRankedSignal = {
  Basketball: "Basketball",
  Football: "Football",
  Baseball: "Baseball",
  Hockey: "Hockey",
  Mma: "MMA",
  Boxing: "Boxing",
  Soccer: "Soccer",
  Cricket: "Cricket",
  Golf: "Golf",
  Tennis: "Tennis",
  Esports: "Esports",
  Racing: "Racing",
  TableTennis: "Table Tennis",
  Pickleball: "Pickleball",
} as const;
export type CategoryEdgeHunterRankedSignal =
  | (typeof CategoryEdgeHunterRankedSignal)[keyof typeof CategoryEdgeHunterRankedSignal]
  | (string & {});

export const categoryEdgeHunterRankedSignalSchema: EnumSchema<CategoryEdgeHunterRankedSignal> =
  s.enumOf<CategoryEdgeHunterRankedSignal>(CategoryEdgeHunterRankedSignal);
