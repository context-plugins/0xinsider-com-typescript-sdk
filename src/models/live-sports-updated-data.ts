import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changedSchema, type Changed } from "./changed.js";
import { liveSportsScoreEntrySchema, type LiveSportsScoreEntry } from "./live-sports-score-entry.js";

/**
 * `live_sports_updated` data: one bounded pulse for one live game. A pulse fires when a material
 * field moved since this game's previous delivered pulse (`scores`, `status`, `period`, `live`,
 * `ended`), at most once per game per 20 seconds. A `live` or `ended` transition is exempt from
 * that interval, and the game clock alone never fires a pulse. Suppressed frames are folded into
 * the next pulse's `changed`, and its body carries the current state.
 */
export type LiveSportsUpdatedData = {
  /** The Polymarket event slug this game trades under. */
  eventSlug: string;
  /** Provider game id, or `null` when the frame carried none. */
  gameId: string | null;
  /** League abbreviation, or `null`. */
  league: string | null;
  /**
   * Durable per-game pulse ordinal, increasing by one per delivered pulse. Deliveries are not
   * ordered, so drop a pulse whose version you already saw.
   */
  version: number;
  /** Material fields that moved since this game's previous delivered pulse. */
  changed: Changed[];
  /**
   * Provider frame time, or `null` when the frame carried none. Never replaced with a local clock.
   */
  observedAt: Date | null;
  /** When the pulse was admitted. */
  publishedAt: Date;
  /** Provider status text, or `null`. */
  status: string | null;
  /** Provider period text ("Q3", "Map 2/3"), or `null`. */
  period: string | null;
  /** Game clock, or `null`. Not a material field: it never fires a pulse on its own. */
  clock: string | null;
  /** Provider live flag, or `null` when the frame carried none. */
  live: boolean | null;
  /** Whether the provider has marked this game final. */
  ended: boolean;
  /** Per-side scores, one line per team. */
  scores: LiveSportsScoreEntry[];
  /** Esports `BoN` series token, or `null` on every other sport. */
  seriesFormat: string | null;
  /** Public game page. Re-read it after a gap instead of replaying pulses. */
  snapshotUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liveSportsUpdatedDataSchema: Schema<LiveSportsUpdatedData> = s.object<LiveSportsUpdatedData>(
  {
    eventSlug: s.string(),
    gameId: s.nullable(s.string()),
    league: s.nullable(s.string()),
    version: s.int(),
    changed: s.array(s.lazy(() => changedSchema)),
    observedAt: s.nullable(s.dateTime()),
    publishedAt: s.dateTime(),
    status: s.nullable(s.string()),
    period: s.nullable(s.string()),
    clock: s.nullable(s.string()),
    live: s.nullable(s.boolean()),
    ended: s.boolean(),
    scores: s.array(s.lazy(() => liveSportsScoreEntrySchema)),
    seriesFormat: s.nullable(s.string()),
    snapshotUrl: s.string(),
    _keysMap: {
      eventSlug: "event_slug",
      gameId: "game_id",
      observedAt: "observed_at",
      publishedAt: "published_at",
      seriesFormat: "series_format",
      snapshotUrl: "snapshot_url",
    },
  },
  { additionalProperties: s.json() },
);
