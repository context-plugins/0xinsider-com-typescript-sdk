import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Strategy = {
  CategoryFocused: "category_focused",
  Diversified: "diversified",
  HighActivity: "high_activity",
  Mixed: "mixed",
  TwoSided: "two_sided",
  Unclassified: "unclassified",
} as const;
export type Strategy = (typeof Strategy)[keyof typeof Strategy] | (string & {});

export const strategySchema: EnumSchema<Strategy> = s.enumOf<Strategy>(Strategy);
