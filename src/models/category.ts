import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Canonical sport bucket. */
export const Category = {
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
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);
