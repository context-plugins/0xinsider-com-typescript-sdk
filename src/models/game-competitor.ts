import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** One side of the game. */
export type GameCompetitor = {
  /** The competitor's name as the provider gives it. */
  name: string;
  /**
   * The provider's league-scoped competitor id, as a string. Omitted when the provider has not
   * identified this side; coverage.competitors then reads labels.
   */
  providerId?: string;
  /** Provider crest or logo URL. Omitted when there is none. */
  logo?: string;
  /**
   * The provider's score for this side, verbatim. A string because the provider sends one: a set
   * score, a map score and a run total are not all integers. Omitted when no live-score frame
   * carries a score.
   */
  score?: string;
  /**
   * The provider's season record for this side, for example 12-4. Omitted when the provider sent
   * none.
   */
  record?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameCompetitorSchema: Schema<GameCompetitor> = s.object<GameCompetitor>(
  {
    name: s.string(),
    providerId: s.optional(s.string()),
    logo: s.optional(s.string()),
    score: s.optional(s.string()),
    record: s.optional(s.string()),
    _keysMap: {
      providerId: "provider_id",
    },
  },
  { additionalProperties: s.json() },
);
