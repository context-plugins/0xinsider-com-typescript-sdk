import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceAvailabilitySchema, type SourceAvailability } from "./source-availability.js";
import { sourceFreshnessSchema, type SourceFreshness } from "./source-freshness.js";
import { sourceStatusSchema, type SourceStatus } from "./source-status.js";
import {
  source0XinsiderComGamesApiSchema,
  type Source0XinsiderComGamesApi,
} from "./source0-xinsider-com-games-api.js";

/**
 * How current this game's facts are. Independent per source: the board half that produced the game,
 * and the live-score frame that produced its scores.
 */
export type GameFreshness = {
  /** Which board half produced this game. */
  source: Source0XinsiderComGamesApi;
  /** Whether that half returned a truthful source body for this read. */
  sourceStatus: SourceStatus;
  /**
   * Whether that half had a source body at all. not_applicable means the sport has no configured
   * source for that half.
   */
  sourceAvailability: SourceAvailability;
  /**
   * Freshness of the cached source body, never inferred from the response clock or the row count.
   */
  sourceFreshness: SourceFreshness;
  /**
   * The source body's data vintage. Omitted when the read has no vintage anchor, which is not age
   * zero.
   */
  sourceObservedAt?: Date;
  /**
   * Age of source_observed_at in seconds, capped at 600. Omitted past the cap or with no anchor.
   */
  sourceAgeSeconds?: number;
  /**
   * Whether a reader should be told these rows are behind. This applies the half's own servable-age
   * bar (15 s live, 120 s upcoming), which is not the same as source_freshness: a live board whose
   * scores are seconds old reads stale for about half of every publish cycle and is not delayed.
   */
  delayed: boolean;
  /** When this game's live-score frame was observed. Omitted when there is no frame. */
  scoresObservedAt?: Date;
  /** The provider's own frame clock. Omitted when the frame carries none. */
  scoresSourceAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameFreshnessSchema: Schema<GameFreshness> = s.object<GameFreshness>(
  {
    source: source0XinsiderComGamesApiSchema,
    sourceStatus: sourceStatusSchema,
    sourceAvailability: sourceAvailabilitySchema,
    sourceFreshness: sourceFreshnessSchema,
    sourceObservedAt: s.optional(s.dateTime()),
    sourceAgeSeconds: s.optional(s.int()),
    delayed: s.boolean(),
    scoresObservedAt: s.optional(s.dateTime()),
    scoresSourceAt: s.optional(s.dateTime()),
    _keysMap: {
      sourceStatus: "source_status",
      sourceAvailability: "source_availability",
      sourceFreshness: "source_freshness",
      sourceObservedAt: "source_observed_at",
      sourceAgeSeconds: "source_age_seconds",
      scoresObservedAt: "scores_observed_at",
      scoresSourceAt: "scores_source_at",
    },
  },
  { additionalProperties: s.json() },
);
