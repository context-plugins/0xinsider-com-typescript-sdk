import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The player ranking tour. */
export const TourTennisRanking = {
  Atp: "atp",
  Wta: "wta",
} as const;
export type TourTennisRanking = (typeof TourTennisRanking)[keyof typeof TourTennisRanking] | (string & {});

export const tourTennisRankingSchema: EnumSchema<TourTennisRanking> =
  s.enumOf<TourTennisRanking>(TourTennisRanking);
