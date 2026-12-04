import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** available when a live-score frame supplied this game's scores. */
export const Scores = {
  Available: "available",
  Unavailable: "unavailable",
} as const;
export type Scores = (typeof Scores)[keyof typeof Scores] | (string & {});

export const scoresSchema: EnumSchema<Scores> = s.enumOf<Scores>(Scores);
