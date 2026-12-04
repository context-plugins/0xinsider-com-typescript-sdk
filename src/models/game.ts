import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameCompetitorSchema, type GameCompetitor } from "./game-competitor.js";
import { gameCoverageSchema, type GameCoverage } from "./game-coverage.js";
import { gameFreshnessSchema, type GameFreshness } from "./game-freshness.js";
import { gameMarketInternalSchema, gameMarketSchema, type GameMarket } from "./game-market.js";
import { gameStatusSchema, type GameStatus } from "./game-status.js";

/**
 * One sports or esports game: both sides, its schedule, provider status, linked Polymarket markets
 * and their available provider moneyline price states. Assembled from the same provider-first live
 * and upcoming projections the site's boards use, with no request-time provider fan-out.
 */
export type Game = {
  /** @default "game" */
  object?: "game";
  /**
   * The game's identity, for example mlb-mil-cin-2026-06-22. The same key the live_sports_updated
   * webhook pulse carries and the same key /api/v1/games/{event_slug} takes.
   */
  eventSlug: string;
  /**
   * The provider's Gamma gameId, as a string. Omitted when the canonical owner has no single value
   * for this slug: the provider stamps one gameId across an event's derivative siblings, so an
   * ambiguous read is reported as unknown rather than guessed.
   */
  gameId?: string;
  /**
   * The canonical sport bucket, for example Soccer or Table Tennis. Omitted when neither the board
   * scope nor the provider category names one.
   */
  sport?: string;
  /**
   * The league tag, for example nfl or epl. Omitted for a sport served as one whole bucket with no
   * league scope.
   */
  league?: string;
  /** The provider's event title. Omitted when the provider sent none. */
  title?: string;
  /**
   * Kickoff in UTC, as the provider supplied it. Omitted when the provider published none;
   * coverage.schedule then reads unavailable.
   */
  scheduledAt?: Date;
  /**
   * Where the game is in its own life, as the provider reports it. A postponement, a cancellation
   * and a suspension each keep their own state, so a client can tell a game that will be played
   * later from one that never will be.
   */
  status: GameStatus;
  /**
   * Both sides, in the provider's own order. For a team league the provider lists the home side
   * first. Empty when the provider identified neither side.
   */
  competitors: GameCompetitor[];
  /** The esports series length, for example Bo3. Omitted for everything else. */
  seriesFormat?: string;
  /**
   * Whether this read includes a market classified as paying on a draw, including soccer's
   * independent 1X2 draw leg. Read this instead of assuming a two-outcome moneyline.
   */
  drawOffered: boolean;
  /** Every market this read linked to the game, ordered by condition_id. */
  markets: GameMarket[];
  /**
   * How current this game's facts are. Independent per source: the board half that produced the
   * game, and the live-score frame that produced its scores.
   */
  freshness: GameFreshness;
  /**
   * What this game's read actually supplied, so a client branches on coverage instead of on a
   * missing key.
   */
  coverage: GameCoverage;
  /** The game's page on 0xinsider. */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const gameProperties: s.Shape<Game> = {
  object: s.defaulted(s.literal("game"), "game"),
  eventSlug: s.string(),
  gameId: s.optional(s.string()),
  sport: s.optional(s.string()),
  league: s.optional(s.string()),
  title: s.optional(s.string()),
  scheduledAt: s.optional(s.dateTime()),
  status: gameStatusSchema,
  competitors: s.array(s.lazy(() => gameCompetitorSchema)),
  seriesFormat: s.optional(s.string()),
  drawOffered: s.boolean(),
  markets: s.array(s.lazy(() => gameMarketInternalSchema)),
  freshness: gameFreshnessSchema,
  coverage: gameCoverageSchema,
  url: s.string(),
  _keysMap: {
    eventSlug: "event_slug",
    gameId: "game_id",
    scheduledAt: "scheduled_at",
    seriesFormat: "series_format",
    drawOffered: "draw_offered",
  },
};

export const gameInternalSchema: Schema<Game> = s.object<Game>(gameProperties, {
  additionalProperties: s.json(),
});

export const gameSchema: Schema<Game> = s.lazySchema(() =>
  s.object<Game>(
    {
      ...gameProperties,
      markets: s.array(s.lazy(() => gameMarketSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
