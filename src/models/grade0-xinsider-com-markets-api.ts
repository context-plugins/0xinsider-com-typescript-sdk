import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * All-time trader grade. This route lists the S/A/B cohort only, the same cohort a Pick of the Day
 * roster lists.
 */
export const Grade0XinsiderComMarketsApi = {
  S: "S",
  A: "A",
  B: "B",
} as const;
export type Grade0XinsiderComMarketsApi =
  | (typeof Grade0XinsiderComMarketsApi)[keyof typeof Grade0XinsiderComMarketsApi]
  | (string & {});

export const grade0XinsiderComMarketsApiSchema: EnumSchema<Grade0XinsiderComMarketsApi> =
  s.enumOf<Grade0XinsiderComMarketsApi>(Grade0XinsiderComMarketsApi);
