import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Sections = {
  Entries: "entries",
  Stats: "stats",
  Monthly: "monthly",
  YearTotals: "year_totals",
  Drawdown: "drawdown",
} as const;
export type Sections = (typeof Sections)[keyof typeof Sections] | (string & {});

export const sectionsSchema: EnumSchema<Sections> = s.enumOf<Sections>(Sections);
