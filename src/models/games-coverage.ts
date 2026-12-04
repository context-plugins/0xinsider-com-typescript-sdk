import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * What this deployment covers, published with every page so a client never has to guess whether an
 * empty list means no games or no coverage.
 */
export type GamesCoverage = {
  /** Canonical sport buckets served, sorted. */
  sports: string[];
  /** League tags served, sorted. EuroLeague is euroleague under the Basketball sport bucket. */
  leagues: string[];
  /**
   * Scopes whose source half was unavailable for this read, as <sport>:<half>. Empty means every
   * scope answered.
   */
  sourcesUnavailable: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gamesCoverageSchema: Schema<GamesCoverage> = s.object<GamesCoverage>(
  {
    sports: s.array(s.string()),
    leagues: s.array(s.string()),
    sourcesUnavailable: s.array(s.string()),
    _keysMap: {
      sourcesUnavailable: "sources_unavailable",
    },
  },
  { additionalProperties: s.json() },
);
