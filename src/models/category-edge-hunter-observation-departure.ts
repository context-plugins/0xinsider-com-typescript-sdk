import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Canonical sport bucket the departed card carried. */
export const CategoryEdgeHunterObservationDeparture = {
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
export type CategoryEdgeHunterObservationDeparture =
  | (typeof CategoryEdgeHunterObservationDeparture)[keyof typeof CategoryEdgeHunterObservationDeparture]
  | (string & {});

export const categoryEdgeHunterObservationDepartureSchema: EnumSchema<CategoryEdgeHunterObservationDeparture> =
  s.enumOf<CategoryEdgeHunterObservationDeparture>(CategoryEdgeHunterObservationDeparture);
