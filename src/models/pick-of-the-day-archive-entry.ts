import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clvApplicabilitySchema, type ClvApplicability } from "./clv-applicability.js";
import {
  outcome0XinsiderComPickOfTheDayApiSchema,
  type Outcome0XinsiderComPickOfTheDayApi,
} from "./outcome0-xinsider-com-pick-of-the-day-api.js";
import { requiredTierSchema, type RequiredTier } from "./required-tier.js";

export type PickOfTheDayArchiveEntry = {
  /** The pick's local publication date (YYYY-MM-DD). */
  pickDate: string;
  /**
   * Deprecated compatibility daily release slot; use pick_id for identity and publication_order for
   * scheduling.
   *
   * @deprecated
   */
  pickRank: number;
  /**
   * When this selection was published, as RFC3339 UTC. Use this instant for publication feeds and
   * timelines; pick_date is the America/New_York product day, not a publication timestamp. Absent
   * only for historical rows whose publication instant is unknown.
   */
  publishedAt?: Date;
  /** Human-readable matchup (e.g. "Portugal vs. Uzbekistan"). */
  matchup?: string;
  /**
   * Frozen canonical sport bucket (e.g. "Basketball", "MMA", or "Soccer"). Existing semantics are
   * unchanged; presentation consumers should prefer display_category when present.
   */
  category?: string;
  /**
   * Frozen public presentation category. Tennis uses the provider-verified ATP or WTA tour,
   * including Wimbledon and doubles; unknown tours retain Tennis. Every men's and women's cricket
   * competition uses Cricket. Other sports use the curated league, esports title or soccer
   * competition label, then the provider series name without its season year, then category when no
   * competition is known. The canonical category and measured cohort are unchanged: an esports
   * title still uses the pooled Esports category. Optional for mixed-version client compatibility.
   */
  displayCategory?: string;
  /**
   * Provider (Polymarket Gamma) market thumbnail URL (markets.image); omitted (not null) when the
   * market has no image. Public regardless of the backed-side gate, so present for pending rows
   * too.
   */
  imageUrl?: string;
  /**
   * The backed side's outcome label. Omitted for a still-pending pick when the request is not from
   * an authenticated Pro key.
   */
  pickOutcomeLabel?: string;
  /**
   * Recorded top grade on the backed side in the public V1 compatibility projection. Omitted when
   * unavailable. Historical values remain recorded snapshots.
   */
  topGrade?: string;
  /** Settlement outcome of the backed side; 'pending' until the market resolves. */
  outcome: Outcome0XinsiderComPickOfTheDayApi;
  /**
   * Pre-formatted settlement status for display: "Win" / "Loss" / "Void" / "Pending" -- the outcome
   * enum above as a label, from the same formatter the pick payload's outcome_display uses.
   * Convenience only; outcome is the source value.
   */
  outcomeDisplay?: string;
  /**
   * When outcome was LAST written to a settled value (RFC3339 UTC), the same instant the commitment
   * ledger publishes. It moves with a corrected market re-mapping an already-settled pick. Omitted
   * (not null) for a pending pick and for a pick that settled before the instant was recorded, so
   * absence means the instant is unknown, never that the pick is unsettled -- outcome answers that.
   * Additive and optional for mixed-version client compatibility.
   */
  resolvedAt?: Date;
  /**
   * The flat stake this row was valued at, in USD: 1000 since 2026-09-22 (100 before). Every row of
   * the record is valued at the current stake, including picks published before the change. Present
   * exactly when return_usd is.
   */
  stakeUsd?: number;
  /**
   * Gross return of stake_usd on this resolved pick: a win returns stake_usd / backed_price and a
   * loss returns 0. A loss always returns 0 (the whole stake is lost regardless of price). The
   * operand is published beside it as backed_price on every row that carries a return, so the entry
   * never has to be recovered by inverting this number. Omitted (not null) for a still-pending
   * pick, for a void (the market settled with no winner, or the game was suspended or postponed and
   * not completed within 72 hours of kickoff, so the pick is not staked) and for a resolved WIN
   * with no frozen price (a win's payout needs the price); mirrors the backend skip-when-absent
   * behavior and the route-client optional (non-nullable) schema.
   */
  returnUsd?: number;
  /**
   * The same return on a literal $100 (a win returns 100 / backed_price, a loss 0), kept for
   * compatibility: the field predates stake_usd and its name promises the $100 basis. Present
   * exactly when return_usd is.
   */
  returnPer100?: number;
  /**
   * Pre-formatted return_usd as USD with cents: "$2,000.00". Present exactly when return_usd is --
   * it is formatted from that already-gated value -- so it is omitted for a still-pending pick, a
   * void, an unpriced win, and any pick whose backed side is withheld. Convenience only; return_usd
   * is the source value.
   */
  payoutDisplay?: string;
  /**
   * Frozen price of the backed side (0..1) that return_usd and return_per_100 were computed from:
   * on a win, stake_usd / backed_price equals return_usd. It is the Polymarket CLOB order book
   * midpoint at release, frozen write-once at publication, not an executed fill: a buyer lifts the
   * ask, so a subscriber's own entry is usually a little worse than this price. Present exactly
   * when return_usd is, and on a void, which carries no return: so it is omitted for a
   * still-pending pick, an unpriced win, and any pick whose backed side is withheld.
   */
  backedPrice?: number;
  /**
   * Closing-line value toward the backed side, computed as (close / entry - 1) * 100. Omitted when
   * the row is gated, ineligible, or not measured.
   */
  clvPct?: number;
  /** Backend-formatted signed CLV percentage, present exactly when clv_pct is present. */
  clvDisplay?: string;
  /**
   * Entry operand of clv_pct: the frozen pick probability the close is compared against. It equals
   * backed_price, which CLV eligibility requires. Present exactly when clv_pct is.
   */
  clvEntryPrice?: number;
  /**
   * Close operand of clv_pct: the last valid Polymarket probability before the close bound
   * (kickoff, or the first instant the live feed reported the game in progress when that came
   * earlier). Present exactly when clv_pct is; the close timestamp stays private.
   */
  clvClosePrice?: number;
  /** Whether CLV applies. A visible resolved pick published after kickoff is not_applicable. */
  clvApplicability?: ClvApplicability;
  /**
   * Backend-owned CLV text. A measured row names the entry, then the close, then the formula (close
   * / entry - 1) x 100 and its rounded result; otherwise it gives the reason CLV does not apply or
   * is unavailable.
   */
  clvExplanation?: string;
  /**
   * Exact backend CLV capture disposition for this visible row. Pending and terminal provider or
   * quality statuses are distinguishable; capture timestamps are never serialized, while a measured
   * row's entry and close prices are published as clv_entry_price and clv_close_price.
   */
  clvStatus?: string;
  /**
   * Backend-owned CLV evidence basis. Source-null price-match bases preserve unknown original
   * provenance. `historical_provider_nearby_price_match` requires a matching Polymarket point
   * within five minutes before publication.
   */
  clvBasis?: string;
  /**
   * Net return for this pick in stake units (return_usd / stake_usd - 1), where one unit is one
   * stake_usd stake; the same figure under any stake size. Omitted when the backed side is withheld
   * or the pick is not valued.
   */
  unitScore?: number;
  /** Backend-formatted signed unit score, present exactly when unit_score is present. */
  unitScoreDisplay?: string;
  /** The account or paid tier needed to open this unresolved rank. */
  requiredTier?: RequiredTier;
  /**
   * True for an unauthorized unresolved row. Game identity, category, image, publication clock and
   * all backed facts are omitted.
   */
  backedSideLocked?: boolean;
  /** Stable pick row identity as decimal text. Never use a quality rank as identity. */
  pickId: string;
  /** Compatibility release slot. No quality claim; historic scheduling order is retained. */
  publicationOrder: number;
  /**
   * Viewer-independent free selection designation. New rows store it explicitly; historic null
   * storage uses the original free slot.
   */
  isFreeSelection: boolean;
  /**
   * Deprecated (#24157): always null. No replacement lineage was ever recorded in this field; the
   * key stays so existing V1 clients keep parsing. Identify a pick by pick_id.
   *
   * @deprecated
   */
  supersedesPickId: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pickOfTheDayArchiveEntryProperties: s.Shape<PickOfTheDayArchiveEntry> = {
  pickDate: s.dateOnly(),
  pickRank: s.int(),
  publishedAt: s.optional(s.dateTime()),
  matchup: s.optional(s.string()),
  category: s.optional(s.string()),
  displayCategory: s.optional(s.string()),
  imageUrl: s.optional(s.string()),
  pickOutcomeLabel: s.optional(s.string()),
  topGrade: s.optional(s.string()),
  outcome: outcome0XinsiderComPickOfTheDayApiSchema,
  outcomeDisplay: s.optional(s.string()),
  resolvedAt: s.optional(s.dateTime()),
  stakeUsd: s.optional(s.float64()),
  returnUsd: s.optional(s.float64()),
  returnPer100: s.optional(s.float64()),
  payoutDisplay: s.optional(s.string()),
  backedPrice: s.optional(s.float64()),
  clvPct: s.optional(s.float64()),
  clvDisplay: s.optional(s.string()),
  clvEntryPrice: s.optional(s.float64()),
  clvClosePrice: s.optional(s.float64()),
  clvApplicability: s.optional(s.lazy(() => clvApplicabilitySchema)),
  clvExplanation: s.optional(s.string()),
  clvStatus: s.optional(s.string()),
  clvBasis: s.optional(s.string()),
  unitScore: s.optional(s.float64()),
  unitScoreDisplay: s.optional(s.string()),
  requiredTier: s.optional(s.lazy(() => requiredTierSchema)),
  backedSideLocked: s.optional(s.boolean()),
  pickId: s.string(),
  publicationOrder: s.int(),
  isFreeSelection: s.boolean(),
  supersedesPickId: s.nullable(s.string()),
  _keysMap: {
    pickDate: "pick_date",
    pickRank: "pick_rank",
    publishedAt: "published_at",
    displayCategory: "display_category",
    imageUrl: "image_url",
    pickOutcomeLabel: "pick_outcome_label",
    topGrade: "top_grade",
    outcomeDisplay: "outcome_display",
    resolvedAt: "resolved_at",
    stakeUsd: "stake_usd",
    returnUsd: "return_usd",
    returnPer100: "return_per_100",
    payoutDisplay: "payout_display",
    backedPrice: "backed_price",
    clvPct: "clv_pct",
    clvDisplay: "clv_display",
    clvEntryPrice: "clv_entry_price",
    clvClosePrice: "clv_close_price",
    clvApplicability: "clv_applicability",
    clvExplanation: "clv_explanation",
    clvStatus: "clv_status",
    clvBasis: "clv_basis",
    unitScore: "unit_score",
    unitScoreDisplay: "unit_score_display",
    requiredTier: "required_tier",
    backedSideLocked: "backed_side_locked",
    pickId: "pick_id",
    publicationOrder: "publication_order",
    isFreeSelection: "is_free_selection",
    supersedesPickId: "supersedes_pick_id",
  },
};

export const pickOfTheDayArchiveEntryInternalSchema: Schema<PickOfTheDayArchiveEntry> =
  s.object<PickOfTheDayArchiveEntry>(pickOfTheDayArchiveEntryProperties, { additionalProperties: s.json() });

export const pickOfTheDayArchiveEntrySchema: Schema<PickOfTheDayArchiveEntry> = s.lazySchema(() =>
  s.object<PickOfTheDayArchiveEntry>(
    {
      ...pickOfTheDayArchiveEntryProperties,
      pickRank: s.int().check(s.gte(1), s.lte(30)),
      pickId: s.string().check(s.pattern("^[1-9][0-9]*$")),
      supersedesPickId: s.nullable(s.string().check(s.pattern("^[1-9][0-9]*$"))),
    },
    { additionalProperties: s.json() },
  ),
);
