import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoryEdgeHunterRankedSignalSchema,
  type CategoryEdgeHunterRankedSignal,
} from "./category-edge-hunter-ranked-signal.js";
import {
  edgeHunterCategorySkillInternalSchema,
  edgeHunterCategorySkillSchema,
  type EdgeHunterCategorySkill,
} from "./edge-hunter-category-skill.js";
import { edgeHunterMarketContextSchema, type EdgeHunterMarketContext } from "./edge-hunter-market-context.js";
import { netSideSchema, type NetSide } from "./net-side.js";
import {
  topGradeEdgeHunterRankedSignalSchema,
  type TopGradeEdgeHunterRankedSignal,
} from "./top-grade-edge-hunter-ranked-signal.js";

/**
 * One ranked pre-game sports market where graded sharp money is piled on one side, with
 * required-status category evidence from partial forward-observed Polymarket fills.
 */
export type EdgeHunterRankedSignal = {
  /**
   * The side profitable wallets hold, as a provider-backed display label. Canonical spelling of
   * piled_side (#16310), same value: when provider group context is unavailable it may remain a
   * bare Yes/No/Over/Under, so do not use it alone as participant identity.
   */
  side: string | null;
  /**
   * UTC time at which the snapshot that ranked this row was computed. Canonical spelling of
   * signal_created_at (#16310), same value.
   */
  rankedAt: Date;
  /** Recorded side backing score; higher values indicate stronger backing. */
  backingScore: number;
  /**
   * Signed share of graded money on the side, (yes_usd - no_usd)/(yes_usd + no_usd) in [-1, 1]
   * (side-yes positive, side-no negative). Canonical spelling of smart_score (#16309, #16310), same
   * value.
   */
  sideShare: number | null;
  /** Polymarket condition id. */
  conditionId: string;
  /**
   * UTC time at which the immutable signal snapshot was computed. Every row from one snapshot
   * shares this value; it is not provider market creation time and is not rewritten at request
   * time. Deprecated (#16310): `ranked_at` is the canonical spelling and carries the same value;
   * this key stays on the wire.
   *
   * @deprecated
   */
  signalCreatedAt: Date;
  /**
   * Polymarket CLOB token id (ERC1155 asset id, decimal string) for the PILED outcome; null when
   * unavailable.
   */
  tokenId: string | null;
  /**
   * Canonical sport bucket (e.g. Basketball, Tennis); null when the raw category has no canonical
   * mapping.
   */
  category: CategoryEdgeHunterRankedSignal | null;
  /** Raw provider category as stored (e.g. NBA, EPL). */
  rawCategory: string | null;
  title: string | null;
  eventSlug: string | null;
  /**
   * Kickoff (UTC). In the future at SNAPSHOT time and within the requested horizon; because the
   * response is served from a shared snapshot cached up to the ~180s TTL, a served kickoff can be
   * up to ~180s in the past relative to the response time. Not a live guarantee that the game has
   * not yet started.
   */
  gameStartTime: Date | null;
  /**
   * Nullable provider-backed piled-outcome display label. When provider group context is
   * unavailable, it may remain a bare Yes/No/Over/Under; do not use it alone as participant
   * identity. Deprecated (#16310): `side` is the canonical spelling and carries the same value;
   * this key stays on the wire.
   *
   * @deprecated
   */
  piledSide: string | null;
  /**
   * Provider binary-column selector: 0 selects outcome_yes/token_id_yes; 1 selects
   * outcome_no/token_id_no. It does not identify home/away or a participant. Use piled_side
   * together with title/event context for display.
   */
  piledOutcomeIndex: number;
  /**
   * Piled-side dollar concentration backed_usd / (yes_usd + no_usd), in (0.5, 1] for a real pile;
   * null when there is no sharp USD.
   */
  sharpPct: number | null;
  /** Raw piled-side sharp-money USD. */
  backedSharpUsd: number;
  /** S-grade graded holders on the piled side. */
  sCount: number;
  /** A-grade graded holders on the piled side. */
  aCount: number;
  /** B-grade graded holders on the piled side. */
  bCount: number;
  /** Piled-side graded holder count (s_count + a_count + b_count). */
  gradedHolders: number;
  /** Best grade present on the piled side; null when none. */
  topGrade: TopGradeEdgeHunterRankedSignal | null;
  /**
   * Canonical sharp-money score (yes_usd - no_usd)/(yes_usd + no_usd) in [-1, 1] (piled-yes
   * positive, piled-no negative). Deprecated (#16310): `side_share` is the canonical spelling and
   * carries the same value; this key stays on the wire.
   *
   * @deprecated
   */
  smartScore: number | null;
  /** Cumulative provider taker volume in shares, not cash or dollars. */
  volume: number | null;
  /** Aggregate recent flow direction on the market; null when unavailable. */
  netSide: NetSide | null;
  /**
   * Recorded conviction score; higher values indicate stronger conviction.
   *
   * @deprecated
   */
  convictionScore: number;
  /**
   * Piled-side graded holders read one-way: their fresh open legs across the signal game's markets
   * (cross-market within the one game; moneyline+spread family only) all back the same team, or,
   * when the market's holder scan was complete, Polymarket's currentValue shows no opposite leg on
   * this market worth 10% of the backed leg and no fresh leg opposes it. Null when the directional
   * read was not computed (no groupable game, no holder-level data on this ranking path, or the
   * enrichment read failed) or classified nobody.
   */
  oneWayHolderCount: number | null;
  /**
   * Piled-side graded holders classified HEDGED across the game by fresh legs (they back two or
   * more distinct teams). A wallet long both outcomes of this market is not one-way and not counted
   * here. Null when the directional read was not computed or classified nobody.
   */
  hedgedHolderCount: number | null;
  /**
   * Piled-side graded USD held by one-way wallets (share-weighted allocation of backed_sharp_usd).
   * Null when the directional read was not computed or classified nobody.
   */
  oneWayGradedUsd: number | null;
  /**
   * One-way fraction of the piled graded dollars, in [0, 1] -- the metric orthogonal to sharp_pct.
   * Stale, unknown, hedged, and two-sided dollars dilute it toward zero (conservative). Null when
   * the directional read was not computed or classified nobody.
   */
  directionalConfidence: number | null;
  /** Recorded side ordering score; higher values sort first. */
  directionalRankScore: number;
  /**
   * Category evidence over the full uncapped piled-side S/A/B holder allocation. It never changes
   * signal membership, ordering, routing, or sizing.
   */
  categorySkill: EdgeHunterCategorySkill;
  /** 1-based rank within the (min_grade-filtered) ranked result. */
  rank: number;
  /**
   * Required nullable frozen metadata context. Null only during the legacy-generation transition;
   * selected reads require sidecar readiness and fail closed with 503 instead.
   */
  marketContext: EdgeHunterMarketContext | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterRankedSignalProperties: s.Shape<EdgeHunterRankedSignal> = {
  side: s.nullable(s.string()),
  rankedAt: s.dateTime(),
  backingScore: s.float64(),
  sideShare: s.nullable(s.float64()),
  conditionId: s.string(),
  signalCreatedAt: s.dateTime(),
  tokenId: s.nullable(s.string()),
  category: s.nullable(s.lazy(() => categoryEdgeHunterRankedSignalSchema)),
  rawCategory: s.nullable(s.string()),
  title: s.nullable(s.string()),
  eventSlug: s.nullable(s.string()),
  gameStartTime: s.nullable(s.dateTime()),
  piledSide: s.nullable(s.string()),
  piledOutcomeIndex: s.int(),
  sharpPct: s.nullable(s.float64()),
  backedSharpUsd: s.float64(),
  sCount: s.int(),
  aCount: s.int(),
  bCount: s.int(),
  gradedHolders: s.int(),
  topGrade: s.nullable(s.lazy(() => topGradeEdgeHunterRankedSignalSchema)),
  smartScore: s.nullable(s.float64()),
  volume: s.nullable(s.float64()),
  netSide: s.nullable(s.lazy(() => netSideSchema)),
  convictionScore: s.float64(),
  oneWayHolderCount: s.nullable(s.int()),
  hedgedHolderCount: s.nullable(s.int()),
  oneWayGradedUsd: s.nullable(s.float64()),
  directionalConfidence: s.nullable(s.float64()),
  directionalRankScore: s.float64(),
  categorySkill: edgeHunterCategorySkillInternalSchema,
  rank: s.int(),
  marketContext: s.nullable(s.lazy(() => edgeHunterMarketContextSchema)),
  _keysMap: {
    rankedAt: "ranked_at",
    backingScore: "backing_score",
    sideShare: "side_share",
    conditionId: "condition_id",
    signalCreatedAt: "signal_created_at",
    tokenId: "token_id",
    rawCategory: "raw_category",
    eventSlug: "event_slug",
    gameStartTime: "game_start_time",
    piledSide: "piled_side",
    piledOutcomeIndex: "piled_outcome_index",
    sharpPct: "sharp_pct",
    backedSharpUsd: "backed_sharp_usd",
    sCount: "s_count",
    aCount: "a_count",
    bCount: "b_count",
    gradedHolders: "graded_holders",
    topGrade: "top_grade",
    smartScore: "smart_score",
    netSide: "net_side",
    convictionScore: "conviction_score",
    oneWayHolderCount: "one_way_holder_count",
    hedgedHolderCount: "hedged_holder_count",
    oneWayGradedUsd: "one_way_graded_usd",
    directionalConfidence: "directional_confidence",
    directionalRankScore: "directional_rank_score",
    categorySkill: "category_skill",
    marketContext: "market_context",
  },
};

export const edgeHunterRankedSignalInternalSchema: Schema<EdgeHunterRankedSignal> =
  s.object<EdgeHunterRankedSignal>(edgeHunterRankedSignalProperties, { additionalProperties: s.json() });

export const edgeHunterRankedSignalSchema: Schema<EdgeHunterRankedSignal> = s.lazySchema(() =>
  s.object<EdgeHunterRankedSignal>(
    {
      ...edgeHunterRankedSignalProperties,
      categorySkill: edgeHunterCategorySkillSchema,
    },
    { additionalProperties: s.json() },
  ),
);
