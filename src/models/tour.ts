import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Tennis tour this competitor belongs to. Present for every tennis entry whether or not `headshot`
 * resolved, so a consumer can tell a tennis player with no photo from a non-tennis team. Absent for
 * every other sport. Only `atp` and `wta` name a gender; the ITF World Tennis Tour runs men's and
 * women's events and the provider does not say which, so `itf` means tennis with gender unknown.
 */
export const Tour = {
  Atp: "atp",
  Wta: "wta",
  Itf: "itf",
} as const;
export type Tour = (typeof Tour)[keyof typeof Tour] | (string & {});

export const tourSchema: EnumSchema<Tour> = s.enumOf<Tour>(Tour);
