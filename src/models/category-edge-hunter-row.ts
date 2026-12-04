import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CategoryEdgeHunterRow = {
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
export type CategoryEdgeHunterRow =
  | (typeof CategoryEdgeHunterRow)[keyof typeof CategoryEdgeHunterRow]
  | (string & {});

export const categoryEdgeHunterRowSchema: EnumSchema<CategoryEdgeHunterRow> =
  s.enumOf<CategoryEdgeHunterRow>(CategoryEdgeHunterRow);
