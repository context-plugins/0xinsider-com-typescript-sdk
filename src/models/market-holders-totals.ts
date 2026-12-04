import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketHoldersSideGradesSchema, type MarketHoldersSideGrades } from "./market-holders-side-grades.js";

/**
 * Roster totals BEFORE any `outcome` or `min_grade` filter, so a page always knows the whole market
 * it was cut from.
 */
export type MarketHoldersTotals = {
  /** Distinct graded wallets with net exposure; a two-sided wallet counts once. */
  gradedCount: number;
  yesCount: number;
  noCount: number;
  yesShares: number;
  noShares: number;
  /** Polymarket currentValue summed over the graded wallets netting YES. */
  yesUsd: number;
  /** Polymarket currentValue summed over the graded wallets netting NO. */
  noUsd: number;
  yesGrades: MarketHoldersSideGrades;
  noGrades: MarketHoldersSideGrades;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketHoldersTotalsSchema: Schema<MarketHoldersTotals> = s.object<MarketHoldersTotals>(
  {
    gradedCount: s.int(),
    yesCount: s.int(),
    noCount: s.int(),
    yesShares: s.float64(),
    noShares: s.float64(),
    yesUsd: s.float64(),
    noUsd: s.float64(),
    yesGrades: marketHoldersSideGradesSchema,
    noGrades: marketHoldersSideGradesSchema,
    _keysMap: {
      gradedCount: "graded_count",
      yesCount: "yes_count",
      noCount: "no_count",
      yesShares: "yes_shares",
      noShares: "no_shares",
      yesUsd: "yes_usd",
      noUsd: "no_usd",
      yesGrades: "yes_grades",
      noGrades: "no_grades",
    },
  },
  { additionalProperties: s.json() },
);
