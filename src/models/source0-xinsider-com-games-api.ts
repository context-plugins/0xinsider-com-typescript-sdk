import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Which board half produced this game. */
export const Source0XinsiderComGamesApi = {
  Live: "live",
  Upcoming: "upcoming",
} as const;
export type Source0XinsiderComGamesApi =
  | (typeof Source0XinsiderComGamesApi)[keyof typeof Source0XinsiderComGamesApi]
  | (string & {});

export const source0XinsiderComGamesApiSchema: EnumSchema<Source0XinsiderComGamesApi> =
  s.enumOf<Source0XinsiderComGamesApi>(Source0XinsiderComGamesApi);
