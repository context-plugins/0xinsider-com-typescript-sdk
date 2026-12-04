import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { competitorsSchema, type Competitors } from "./competitors.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import { scoresSchema, type Scores } from "./scores.js";

/**
 * What this game's read actually supplied, so a client branches on coverage instead of on a missing
 * key.
 */
export type GameCoverage = {
  /** available when a live-score frame supplied this game's scores. */
  scores: Scores;
  /**
   * provider_ids when every side carries a provider id, labels when only the provider's names
   * identify them, unavailable when neither exists. Do not join on names when this reads labels.
   */
  competitors: Competitors;
  /** available when the provider supplied a kickoff. */
  schedule: Schedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameCoverageSchema: Schema<GameCoverage> = s.object<GameCoverage>(
  {
    scores: scoresSchema,
    competitors: competitorsSchema,
    schedule: scheduleSchema,
  },
  { additionalProperties: s.json() },
);
