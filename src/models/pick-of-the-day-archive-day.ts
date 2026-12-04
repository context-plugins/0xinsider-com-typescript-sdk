import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sweepSchema, type Sweep } from "./sweep.js";

export type PickOfTheDayArchiveDay = {
  /** The product day (YYYY-MM-DD). */
  date: string;
  /** Published picks on the day: wins + losses + void + pending. */
  picks: number;
  /**
   * Picks on the day that resolved as a win, counted by the same pass as hit_rate.wins, so the day
   * entries sum to the headline record.
   */
  wins: number;
  /** Picks on the day that resolved as a loss, counted by the same pass as hit_rate.losses. */
  losses: number;
  /**
   * Picks on the day that resolved void: the market settled with no winner, or the game was
   * suspended or postponed and not completed within 72 hours of kickoff. A void is neither a win
   * nor a loss and is not staked, so it enters no money figure.
   */
  void: number;
  /**
   * Picks on the day not yet resolved. A day whose picks are all pending is a real 0-0 day with
   * pending > 0, not a missing record.
   */
  pending: number;
  /**
   * Net units over the day's visible, valued, staked (win or loss) picks: the same population
   * staked_usd runs over. Omitted when the day has not scored -- every pick still pending or void,
   * or a price-gated current row -- which is not the same as a real 0.0 day.
   */
  unitScore?: number;
  /**
   * unit_score pre-formatted as signed units to two decimals (for example +1.24u or -2.00u), by the
   * same formatter the per-pick unit_score_display and hit_rate.unit_score_display use. Present
   * exactly when unit_score is; unit_score is the source value.
   */
  unitScoreDisplay?: string;
  /**
   * win when every decided pick on the day won, loss when every one lost, over at least three
   * decided (win or loss) picks with nothing pending. Omitted for every other day. A void is not a
   * result: it neither lifts a day over the floor nor spoils a sweep.
   */
  sweep?: Sweep;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pickOfTheDayArchiveDayProperties: s.Shape<PickOfTheDayArchiveDay> = {
  date: s.dateOnly(),
  picks: s.int(),
  wins: s.int(),
  losses: s.int(),
  void: s.int(),
  pending: s.int(),
  unitScore: s.optional(s.float64()),
  unitScoreDisplay: s.optional(s.string()),
  sweep: s.optional(s.lazy(() => sweepSchema)),
  _keysMap: {
    unitScore: "unit_score",
    unitScoreDisplay: "unit_score_display",
  },
};

export const pickOfTheDayArchiveDayInternalSchema: Schema<PickOfTheDayArchiveDay> =
  s.object<PickOfTheDayArchiveDay>(pickOfTheDayArchiveDayProperties, { additionalProperties: s.json() });

export const pickOfTheDayArchiveDaySchema: Schema<PickOfTheDayArchiveDay> = s.lazySchema(() =>
  s.object<PickOfTheDayArchiveDay>(
    {
      ...pickOfTheDayArchiveDayProperties,
      picks: s.int().check(s.gte(1)),
      wins: s.int().check(s.gte(0)),
      losses: s.int().check(s.gte(0)),
      void: s.int().check(s.gte(0)),
      pending: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
