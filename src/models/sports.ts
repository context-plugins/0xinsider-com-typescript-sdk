import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liveScoreInternalSchema, liveScoreSchema, type LiveScore } from "./live-score.js";
import { statusSportsSchema, type StatusSports } from "./status-sports.js";

export type Sports = {
  status: StatusSports;
  source: string;
  liveMatchKey?: string;
  liveLeagueKey?: string;
  /**
   * Live-score period and elapsed may be omitted when unavailable (older responses use null). A
   * score entry may omit full_name when it equals team; fall back to team. Distinct aliases and
   * score admission markers are preserved. For live esports, scores[].map_score retains an
   * available pair through an update omitting both sides only within the same live map, series
   * format and series totals. Map changes and final state follow current provider updates; absent
   * detail remains unavailable. Optional tennis_points supplies independently sourced current-game
   * points and serving side; absence means unavailable. Compatible unexpired tennis_points survives
   * temporary supplemental snapshot unavailability or contention; expiry and set/game mismatch
   * still clear it.
   */
  liveScore?: LiveScore;
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sportsProperties: s.Shape<Sports> = {
  status: statusSportsSchema,
  source: s.string(),
  liveMatchKey: s.optional(s.string()),
  liveLeagueKey: s.optional(s.string()),
  liveScore: s.optional(s.lazy(() => liveScoreInternalSchema)),
  reason: s.optional(s.string()),
  _keysMap: {
    liveMatchKey: "live_match_key",
    liveLeagueKey: "live_league_key",
    liveScore: "live_score",
  },
};

export const sportsInternalSchema: Schema<Sports> = s.object<Sports>(sportsProperties, {
  additionalProperties: s.json(),
});

export const sportsSchema: Schema<Sports> = s.lazySchema(() =>
  s.object<Sports>(
    {
      ...sportsProperties,
      liveScore: s.optional(s.lazy(() => liveScoreSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
