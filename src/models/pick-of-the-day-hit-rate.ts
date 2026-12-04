import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clvStateSchema, type ClvState } from "./clv-state.js";
import { seriesSchema, type Series } from "./series.js";

export type PickOfTheDayHitRate = {
  /** Number of decided picks that won. */
  wins: number;
  /** Number of decided picks that lost. */
  losses: number;
  /** Number of decided picks (wins + losses); excludes void and pending. */
  decided: number;
  /**
   * Rolling hit rate as a percentage (wins / decided * 100, to 1 decimal); 0 when none are decided.
   */
  pct: number;
  /** Number of picks that resolved void (excluded from the hit rate). */
  void: number;
  /** Number of picks still pending resolution (excluded from the hit rate). */
  pending: number;
  /**
   * The flat stake every money figure here assumes, in USD: 1000 since 2026-09-22 (100 before).
   * Always present.
   */
  stakeUsd: number;
  /**
   * Cumulative profit (USD) of a stake_usd-per-pick strategy over visible valued settled picks: a
   * priced win pays stake_usd/backed_price - stake_usd, every visible loss pays -stake_usd
   * independent of price. A void is not staked and adds nothing. An unpriced visible win and a
   * current non-Insider row whose price is gated remain in wins/losses but are excluded from
   * price-derived totals.
   */
  netProfitUsd: number;
  /**
   * Total staked (USD) = stake_usd * count of visible valued settled picks: every visible loss and
   * every priced win. Voids, unpriced wins and current non-Insider rows whose price is gated are
   * excluded.
   */
  stakedUsd: number;
  /**
   * Return on the staked amount as a percentage (net_profit_usd / staked_usd * 100, to 1 decimal);
   * 0 when nothing is staked.
   */
  roiPct: number;
  /**
   * Pre-formatted net profit for display, e.g. "+$100" / "-$40". Whole dollars, signed,
   * round-then-signed so a rounds-to-zero record reads "+$0" (never "-$0"). Convenience only;
   * net_profit_usd is the source value.
   */
  netProfitDisplay: string;
  /**
   * Pre-formatted ROI for display, e.g. "+8.3%" / "-20.0%". One decimal, signed, round-then-signed
   * so a rounds-to-zero record reads "+0.0%" (never "-0.0%"). Convenience only; roi_pct is the
   * source value.
   */
  roiDisplay: string;
  /**
   * Pre-formatted win rate for display, e.g. "92.3%". One decimal, unsigned. Convenience only; pct
   * is the source value.
   */
  winRateDisplay: string;
  /**
   * Cumulative net return in stake units over the same valued win/loss population as
   * net_profit_usd.
   */
  unitScore?: number;
  /**
   * Backend-formatted signed cumulative unit score, for example "+1.25u". Omitted when no valued
   * settled pick contributes to the aggregate.
   */
  unitScoreDisplay?: string;
  /** Visible resolved archive rows with no CLV capture disposition yet. */
  clvPending: number;
  /** Visible resolved archive rows with a terminal non-measured CLV disposition. */
  clvUnavailable: number;
  /**
   * Aggregate CLV state. Counts remain available for mixed measured/pending/unavailable
   * populations.
   */
  clvState: ClvState;
  /**
   * Visible resolved archive rows with valid basis-specific CLV entry evidence. Known-source bases
   * require CLOB provenance; historical_provider_price_match instead requires source provenance to
   * remain null and the latest provider p entry in the one-hour window at or before publication to
   * match the stored display.
   */
  clvEligible: number;
  /**
   * Every visible resolved archive row, including post-kickoff picks. A price-gated current row is
   * excluded until its backed side becomes visible.
   */
  clvTotal: number;
  /** Eligible resolved public rows with a measured Polymarket CLOB close. */
  clvMeasured: number;
  /** Visible resolved rows published before kickoff. This is the CLV coverage denominator. */
  clvApplicable: number;
  /**
   * Visible resolved rows published after kickoff. These rows remain public but do not enter
   * coverage.
   */
  clvNotApplicable: number;
  /** Measured divided by clv_applicable as a percentage. Omitted when clv_applicable is zero. */
  clvCoveragePct?: number;
  /** Backend-formatted measured/clv_applicable coverage percentage. */
  clvCoverageDisplay?: string;
  /** Backend-owned coverage count text, including the excluded post-kickoff count. */
  clvCoverageExplanation?: string;
  /**
   * Arithmetic mean of per-pick ratio CLV, (close / entry - 1) * 100. A cheap entry weighs more
   * here than a favorite, so the headline average is clv_avg_pp; this field is kept for continuity.
   * Suppressed until at least five measured rows exist.
   */
  clvAvgPct?: number;
  /** Backend-formatted signed average CLV percentage, present when clv_avg_pct is present. */
  clvAvgDisplay?: string;
  /**
   * Arithmetic mean of the measured closing-line move in percentage points, (close - entry) * 100,
   * so every pick counts on the same scale. The headline CLV average. Covers the same measured rows
   * as clv_avg_pct and is suppressed under the same five-row floor.
   */
  clvAvgPp?: number;
  /**
   * Backend-formatted signed average in percentage points, for example "+0.4 pp"; a value that
   * rounds to zero reads "0.0 pp". Present when clv_avg_pp is present.
   */
  clvAvgPpDisplay?: string;
  /** Measured public rows where close is strictly greater than entry. */
  clvBeatsClose: number;
  /** Measured public rows where close exactly equals entry. */
  clvTies: number;
  /**
   * Cumulative track-record series, one point per decided (win/loss) pick in ascending pick_date
   * order (pending and void picks add no point). A non-valued decided row carries cumulative profit
   * forward while advancing hit rate. The last point's net_profit_usd and hit_rate_pct equal the
   * headline net_profit_usd and pct by construction. Empty when nothing is decided.
   */
  series: Series[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pickOfTheDayHitRateSchema: Schema<PickOfTheDayHitRate> = s.object<PickOfTheDayHitRate>(
  {
    wins: s.int(),
    losses: s.int(),
    decided: s.int(),
    pct: s.float64(),
    void: s.int(),
    pending: s.int(),
    stakeUsd: s.float64(),
    netProfitUsd: s.float64(),
    stakedUsd: s.float64(),
    roiPct: s.float64(),
    netProfitDisplay: s.string(),
    roiDisplay: s.string(),
    winRateDisplay: s.string(),
    unitScore: s.optional(s.float64()),
    unitScoreDisplay: s.optional(s.string()),
    clvPending: s.int(),
    clvUnavailable: s.int(),
    clvState: clvStateSchema,
    clvEligible: s.int(),
    clvTotal: s.int(),
    clvMeasured: s.int(),
    clvApplicable: s.int(),
    clvNotApplicable: s.int(),
    clvCoveragePct: s.optional(s.float64()),
    clvCoverageDisplay: s.optional(s.string()),
    clvCoverageExplanation: s.optional(s.string()),
    clvAvgPct: s.optional(s.float64()),
    clvAvgDisplay: s.optional(s.string()),
    clvAvgPp: s.optional(s.float64()),
    clvAvgPpDisplay: s.optional(s.string()),
    clvBeatsClose: s.int(),
    clvTies: s.int(),
    series: s.array(s.lazy(() => seriesSchema)),
    _keysMap: {
      stakeUsd: "stake_usd",
      netProfitUsd: "net_profit_usd",
      stakedUsd: "staked_usd",
      roiPct: "roi_pct",
      netProfitDisplay: "net_profit_display",
      roiDisplay: "roi_display",
      winRateDisplay: "win_rate_display",
      unitScore: "unit_score",
      unitScoreDisplay: "unit_score_display",
      clvPending: "clv_pending",
      clvUnavailable: "clv_unavailable",
      clvState: "clv_state",
      clvEligible: "clv_eligible",
      clvTotal: "clv_total",
      clvMeasured: "clv_measured",
      clvApplicable: "clv_applicable",
      clvNotApplicable: "clv_not_applicable",
      clvCoveragePct: "clv_coverage_pct",
      clvCoverageDisplay: "clv_coverage_display",
      clvCoverageExplanation: "clv_coverage_explanation",
      clvAvgPct: "clv_avg_pct",
      clvAvgDisplay: "clv_avg_display",
      clvAvgPp: "clv_avg_pp",
      clvAvgPpDisplay: "clv_avg_pp_display",
      clvBeatsClose: "clv_beats_close",
      clvTies: "clv_ties",
    },
  },
  { additionalProperties: s.json() },
);
