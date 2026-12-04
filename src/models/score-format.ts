import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Shape the provider score string was parsed into. `two_side` is one aggregate per side (basketball
 * `105-98`), `multi_set` is per-set columns (tennis `6-7(5-7), 6-0, 1-0`), `esports_series` is a
 * maps/sets/format triplet (`000-000|2-0|Bo3`). Omitted when the score could not be parsed.
 */
export const ScoreFormat = {
  TwoSide: "two_side",
  MultiSet: "multi_set",
  EsportsSeries: "esports_series",
} as const;
export type ScoreFormat = (typeof ScoreFormat)[keyof typeof ScoreFormat] | (string & {});

export const scoreFormatSchema: EnumSchema<ScoreFormat> = s.enumOf<ScoreFormat>(ScoreFormat);
