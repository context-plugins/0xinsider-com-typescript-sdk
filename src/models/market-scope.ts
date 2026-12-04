import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Which markets the report counts. sports_and_esports for a period that ends on or after
 * 2026-10-21: totals, categories, top trades and the grade cohort cover sports and esports markets
 * only. all_markets for an earlier period, whose stored report keeps every Polymarket market it
 * published.
 */
export const MarketScope = {
  AllMarkets: "all_markets",
  SportsAndEsports: "sports_and_esports",
} as const;
export type MarketScope = (typeof MarketScope)[keyof typeof MarketScope] | (string & {});

export const marketScopeSchema: EnumSchema<MarketScope> = s.enumOf<MarketScope>(MarketScope);
