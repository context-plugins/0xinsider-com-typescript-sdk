import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { servingSideSchema, type ServingSide } from "./serving-side.js";

/**
 * Optional current-game tennis facts from API-Tennis, aligned with live_score.scores display order.
 * These facts have their own revision and expiry; Polymarket remains the source of sets, match
 * status, period, and the outer live-score revision. New observations require corroborated
 * identity, current set/games, and live state. Where Polymarket publishes no score (tennis doubles,
 * whose live_score reads one 0-0 set throughout), the group binds on both pairs' names, the tour,
 * the date and API-Tennis's live flag, and carries set_games, the provider's set score for the
 * match. Cached responses and replayed frames may still carry expired facts, so clients must
 * enforce expires_at.
 */
export type TennisPoints = {
  /** @default "api_tennis" */
  source?: "api_tennis";
  /** API-Tennis match ID. This is not a Polymarket market or event ID. */
  matchKey: number;
  /**
   * API-Tennis player IDs in the same first/second order as live_score.scores. These are not
   * Polymarket team IDs.
   */
  playerKeys: number[];
  /**
   * Current-game point values in first/second order. Read strings, including A for advantage and
   * numeric tiebreak points. Missing points are not zero.
   */
  points: string[];
  /**
   * The serving player in live_score.scores display order. Omitted when API-Tennis does not
   * identify the server.
   */
  servingSide?: ServingSide;
  /**
   * Orders only the tennis_points group for the same match. Never compare this with
   * live_score.source_revision.
   */
  sourceRevision: number;
  /** When 0xinsider observed these API-Tennis facts. This is not a timestamp from the court. */
  observedAt: Date;
  /**
   * Stop displaying the point group at this instant, even if the enclosing score remains fresh. The
   * group expires 30 seconds after observed_at.
   */
  expiresAt: Date;
  /**
   * Current set number. Display points only while this matches the enclosing scoreboard, unless
   * set_games is present.
   */
  setNumber: number;
  /**
   * Current-set games in first/second order. Display points only while these match the enclosing
   * scoreboard, unless set_games is present.
   */
  games: number[];
  /**
   * API-Tennis games in every listed set, first set first, each in first/second order. Present only
   * when Polymarket publishes no score for the match (tennis doubles): display these as the set
   * score, and discard the group once live_score carries a nonzero game. A deciding match tie-break
   * is listed as games, for example 9-5. Omitted for every other match.
   */
  setGames?: number[][];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tennisPointsProperties: s.Shape<TennisPoints> = {
  source: s.defaulted(s.literal("api_tennis"), "api_tennis"),
  matchKey: s.int(),
  playerKeys: s.array(s.int()),
  points: s.array(s.string()),
  servingSide: s.optional(s.lazy(() => servingSideSchema)),
  sourceRevision: s.int(),
  observedAt: s.dateTime(),
  expiresAt: s.dateTime(),
  setNumber: s.int(),
  games: s.array(s.int()),
  setGames: s.optional(s.array(s.array(s.int()))),
  _keysMap: {
    matchKey: "match_key",
    playerKeys: "player_keys",
    servingSide: "serving_side",
    sourceRevision: "source_revision",
    observedAt: "observed_at",
    expiresAt: "expires_at",
    setNumber: "set_number",
    setGames: "set_games",
  },
};

export const tennisPointsInternalSchema: Schema<TennisPoints> = s.object<TennisPoints>(
  tennisPointsProperties,
  { additionalProperties: s.json() },
);

export const tennisPointsSchema: Schema<TennisPoints> = s.lazySchema(() =>
  s.object<TennisPoints>(
    {
      ...tennisPointsProperties,
      playerKeys: s.array(s.int()).check(s.minLength(2), s.maxLength(2)),
      points: s.array(s.string()).check(s.minLength(2), s.maxLength(2)),
      sourceRevision: s.int().check(s.gte(1)),
      setNumber: s.int().check(s.gte(1)),
      games: s.array(s.int().check(s.gte(0))).check(s.minLength(2), s.maxLength(2)),
      setGames: s.optional(s.array(s.array(s.int().check(s.gte(0))))),
    },
    { additionalProperties: s.json() },
  ),
);
