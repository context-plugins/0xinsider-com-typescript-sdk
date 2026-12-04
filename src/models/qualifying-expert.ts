import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Optional recorded specialist facts on a full response. These describe the trader, not the pick's
 * win probability. Omitted when no recorded specialist is available.
 */
export type QualifyingExpert = {
  /** Trader wallet address. */
  address: string;
  /** Provider display name, or null for an unnamed wallet. */
  name: string | null;
  /** Recorded trader grade. Public V1 preserves its S/A compatibility projection. */
  grade: string | null;
  /**
   * The canonical sport bucket the win rate was measured over (for example Basketball). Can be
   * BROADER than the pick's display_category, which names an exact league such as NBA — label the
   * rate with this field, never with display_category.
   */
  canonicalCategory: string;
  /**
   * Share of the trader’s resolved markets in canonical_category with positive realized P&L, as a
   * 0..1 fraction. Null when not measured. This is a trader statistic, not the pick’s probability
   * of winning.
   */
  winRate: number | null;
  /** Number of resolved markets behind win_rate; null when not measured. */
  nResolved: number | null;
  /**
   * Recorded Polymarket position value on the backed outcome, in USD. It can change after this
   * snapshot.
   */
  positionUsd: number;
  /**
   * Recorded position value on the other outcome of this market, in USD. Omitted when not recorded;
   * zero is a measured value.
   */
  oppositePositionUsd?: number;
  /** Timestamp of the recorded trader statistics. */
  statsComputedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const qualifyingExpertSchema: Schema<QualifyingExpert> = s.object<QualifyingExpert>(
  {
    address: s.string(),
    name: s.nullable(s.string()),
    grade: s.nullable(s.string()),
    canonicalCategory: s.string(),
    winRate: s.nullable(s.float64()),
    nResolved: s.nullable(s.int()),
    positionUsd: s.float64(),
    oppositePositionUsd: s.optional(s.float64()),
    statsComputedAt: s.dateTime(),
    _keysMap: {
      canonicalCategory: "canonical_category",
      winRate: "win_rate",
      nResolved: "n_resolved",
      positionUsd: "position_usd",
      oppositePositionUsd: "opposite_position_usd",
      statsComputedAt: "stats_computed_at",
    },
  },
  { additionalProperties: s.json() },
);
