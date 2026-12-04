import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { counterpartyAnalysisSchema, type CounterpartyAnalysis } from "./counterparty-analysis.js";
import { marketSchema, type Market } from "./market.js";
import { sideSchema, type Side } from "./side.js";
import { suspicionTrackSchema, type SuspicionTrack } from "./suspicion-track.js";
import { traderSchema, type Trader } from "./trader.js";

export type LargeTradeDetail = {
  /** Prefixed ID (wt_...). */
  id: string;
  tradedAt: Date;
  sizeUsd: number;
  side: Side;
  /**
   * Traded outcome label (e.g. "Yes"/"No"/team name), resolved provider-first from the trade's
   * outcome_index against market_canonical (index 0 -> yes, 1 -> no). Distinct axis from side
   * (BUY/SELL): side is the trade direction, outcome is which leg was traded. null for
   * multi-outcome (outcome_index >= 2) or unsynced markets, and for a Polymarket trade recorded
   * before 2026-04-02T00:00:00Z unless its stored outcome_index was verified against the fill's own
   * trade records (before that date the stored index was wrong for a large share of trades; an
   * unverified side is unknown, not defaulted).
   */
  outcome: string | null;
  /**
   * The Polymarket CLOB token id (ERC1155 asset id, decimal string) for the traded outcome; null
   * when unavailable (e.g. unsynced markets) and for a Polymarket trade recorded before
   * 2026-04-02T00:00:00Z whose traded side is not verified (the same rule as outcome).
   */
  tokenId: string | null;
  price: number;
  /**
   * Current trade review score on a 0..1 scale; higher values indicate a stronger review signal.
   * This is the current response value and can differ from the recorded score. Missing measurements
   * remain unavailable.
   */
  reviewScore: number;
  /**
   * Deprecated alias of review_score with the same current value and 0..1 scale. Sunset 2027-02-01
   * (#29352): removed from V1 on that date; read review_score.
   *
   * @deprecated
   */
  signalScore: number;
  /**
   * 0.0–1.0 review score written once when the trade row is inserted, from the trader's statistics
   * at that moment. Populated from 2026-08-03T11:59Z; older rows return null and are never
   * backfilled, because a backfill could only read today's statistics. If a trade is added later,
   * its time-sensitive recorded score reflects that delay. Canonical since #16311;
   * recorded_signal_score carries the same value.
   */
  recordedReviewScore: number | null;
  /**
   * 0.0–1.0 review score written once when the trade row is inserted; null before
   * 2026-08-03T11:59Z. Deprecated (#16311): `recorded_review_score` is the canonical spelling and
   * carries the same value; this key stays on the wire until its sunset on 2027-02-01 (#29352),
   * when it is removed.
   *
   * @deprecated
   */
  recordedSignalScore: number | null;
  /** Persisted live suspicion score from the scorer. Null when the row has no persisted score. */
  suspicionScore: number | null;
  /** Persisted scorer track. Null when a legacy row has no stored track label. */
  suspicionTrack: SuspicionTrack | null;
  /**
   * This fill's size relative to its market: its share count (size_usd / price) divided by the
   * shares the market has traded, Polymarket's recorded volume, which counts shares rather than
   * dollars, as observed at or after the trade, so the value always falls between 0 and 1
   * inclusive. A 20,000-share fill is 0.00005 of a market that has traded 400M shares and 0.125 of
   * one that has traded 160,000, which size_usd alone cannot distinguish. Absent when no volume
   * figure recorded at or after the trade is available, or when that figure is smaller than the
   * fill; never 0 as a stand-in and never capped at 1, because a denominator we cannot trust
   * publishes nothing rather than a trimmed number. A market's volume keeps growing, so the same
   * trade reports a smaller share as the market trades on.
   */
  marketVolumeShare?: number;
  trader: Trader;
  market: Market;
  counterpartyAnalysis: CounterpartyAnalysis;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const largeTradeDetailProperties: s.Shape<LargeTradeDetail> = {
  id: s.string(),
  tradedAt: s.dateTime(),
  sizeUsd: s.float64(),
  side: sideSchema,
  outcome: s.nullable(s.string()),
  tokenId: s.nullable(s.string()),
  price: s.float64(),
  reviewScore: s.float64(),
  signalScore: s.float64(),
  recordedReviewScore: s.nullable(s.float64()),
  recordedSignalScore: s.nullable(s.float64()),
  suspicionScore: s.nullable(s.int()),
  suspicionTrack: s.nullable(s.lazy(() => suspicionTrackSchema)),
  marketVolumeShare: s.optional(s.float64()),
  trader: traderSchema,
  market: marketSchema,
  counterpartyAnalysis: counterpartyAnalysisSchema,
  _keysMap: {
    tradedAt: "traded_at",
    sizeUsd: "size_usd",
    tokenId: "token_id",
    reviewScore: "review_score",
    signalScore: "signal_score",
    recordedReviewScore: "recorded_review_score",
    recordedSignalScore: "recorded_signal_score",
    suspicionScore: "suspicion_score",
    suspicionTrack: "suspicion_track",
    marketVolumeShare: "market_volume_share",
    counterpartyAnalysis: "counterparty_analysis",
  },
};

export const largeTradeDetailInternalSchema: Schema<LargeTradeDetail> = s.object<LargeTradeDetail>(
  largeTradeDetailProperties,
  { additionalProperties: s.json() },
);

export const largeTradeDetailSchema: Schema<LargeTradeDetail> = s.lazySchema(() =>
  s.object<LargeTradeDetail>(
    {
      ...largeTradeDetailProperties,
      suspicionScore: s.nullable(s.int().check(s.gte(0), s.lte(100))),
      marketVolumeShare: s.optional(s.float64().check(s.gte(0), s.lte(1))),
    },
    { additionalProperties: s.json() },
  ),
);
