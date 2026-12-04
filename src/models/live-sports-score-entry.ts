import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** One side's score line inside a `live_sports_updated` pulse. */
export type LiveSportsScoreEntry = {
  /** Team name, ordered for the league (away first where the league reads that way). */
  team: string;
  /** This side's score as the provider sends it. */
  score: string;
  /** Esports series only: this side's current-map score. Absent on other sports. */
  mapScore?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liveSportsScoreEntrySchema: Schema<LiveSportsScoreEntry> = s.object<LiveSportsScoreEntry>(
  {
    team: s.string(),
    score: s.string(),
    mapScore: s.optional(s.string()),
    _keysMap: {
      mapScore: "map_score",
    },
  },
  { additionalProperties: s.json() },
);
