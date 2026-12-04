import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Which side of the game this market's YES leg pays. Soccer 1X2 legs are explicitly classified as
 * home, draw or away by the provider projection. draw is a real value, not a competitor. Omitted
 * when the provider projection cannot classify the leg, which is not the same as other.
 */
export const Side0XinsiderComGamesApi = {
  Home: "home",
  Away: "away",
  Draw: "draw",
  Other: "other",
} as const;
export type Side0XinsiderComGamesApi =
  | (typeof Side0XinsiderComGamesApi)[keyof typeof Side0XinsiderComGamesApi]
  | (string & {});

export const side0XinsiderComGamesApiSchema: EnumSchema<Side0XinsiderComGamesApi> =
  s.enumOf<Side0XinsiderComGamesApi>(Side0XinsiderComGamesApi);
