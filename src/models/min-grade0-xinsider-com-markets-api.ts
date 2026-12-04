import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Requested holder-presence grade floor, S/A/B. A holder at that grade or better admits the row;
 * other holders remain visible.
 */
export const MinGrade0XinsiderComMarketsApi = {
  S: "S",
  A: "A",
  B: "B",
} as const;
export type MinGrade0XinsiderComMarketsApi =
  | (typeof MinGrade0XinsiderComMarketsApi)[keyof typeof MinGrade0XinsiderComMarketsApi]
  | (string & {});

export const minGrade0XinsiderComMarketsApiSchema: EnumSchema<MinGrade0XinsiderComMarketsApi> =
  s.enumOf<MinGrade0XinsiderComMarketsApi>(MinGrade0XinsiderComMarketsApi);
