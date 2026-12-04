import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * One side's score in a single set. The verbatim provider text stays on the team's `score` string;
 * this is the parsed form.
 */
export type ScoreCell = {
  /** Games won in this set. */
  games: number;
  /**
   * Tiebreak points won in this set. Omitted when the set had no tiebreak; absence and zero are
   * different.
   */
  tiebreak?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scoreCellSchema: Schema<ScoreCell> = s.object<ScoreCell>(
  {
    games: s.int(),
    tiebreak: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
