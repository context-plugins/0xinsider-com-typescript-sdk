import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { admittedBySchema, type AdmittedBy } from "./admitted-by.js";
import { categorySchema, type Category } from "./category.js";
import { cohortSchema, type Cohort } from "./cohort.js";
import { directionalStatusSchema, type DirectionalStatus } from "./directional-status.js";
import { edgeHunterMarketContextSchema, type EdgeHunterMarketContext } from "./edge-hunter-market-context.js";
import { piledOutcomeIndexSchema, type PiledOutcomeIndex } from "./piled-outcome-index.js";
import { providerReadSourceSchema, type ProviderReadSource } from "./provider-read-source.js";
import { topGradeSchema, type TopGrade } from "./top-grade.js";

/**
 * One explicitly observation-only holder-pile measurement. It is evidence for cohort evaluation,
 * not an execution instruction, and is isolated from the funded Edge Hunter signals view.
 */
export type EdgeHunterObservation = {
  /**
   * The side profitable wallets hold, as a provider-backed display label. Canonical spelling of
   * piled_side (#16310), same value: when provider group context is unavailable it may remain a
   * bare Yes/No/Over/Under, so do not use it alone as participant identity.
   */
  side: string | null;
  /** Recorded side backing score; higher values indicate stronger backing. */
  backingScore: number;
  /**
   * Signed share of graded money on the side, in [-1, 1]. Canonical spelling of smart_score
   * (#16309, #16310), same value.
   */
  sideShare: number;
  /** Raw Polymarket condition id. */
  conditionId: string;
  /**
   * Provider-backed Polymarket CLOB token id for the piled outcome. Rows without a verified token
   * terminate before emission.
   */
  tokenId: string;
  /** Canonical sport bucket. */
  category: Category;
  /** Raw provider category as stored. */
  rawCategory: string | null;
  /** Provider-backed market title. */
  title: string;
  eventSlug: string | null;
  /** Provider event id when available. */
  eventId: string | null;
  /** Provider parent-event id used as the first event-cap identity when available. */
  parentEventId: string | null;
  /** Provider-backed kickoff time in UTC. */
  gameStartTime: Date;
  /** UTC instant when this row finished provider/holder evaluation. */
  observedAt: Date;
  /**
   * Source cohort or additive projection view. emerging_pile is projected from wider_holder after
   * source computation, overlaps its funnel denominator, and uses the source row's directional
   * evidence.
   */
  cohort: Cohort;
  /**
   * Which evaluation place in its sport the row took this refresh. most_held: a wider_holder place
   * for up to 8 markets per sport kicking off within 24 hours, most graded holders first, kept
   * until kickoff while the holder page still shows a card or could not be read; also every in_play
   * row, whose places go most graded holders first. soonest_kickoff: a wider_holder place among the
   * sport's 8 soonest kickoffs, which is not kept. emerging_pile rows carry their source
   * wider_holder row's value. Filter on most_held to keep the most-held selection. most_held_48h:
   * every row of an admission=most_held_48h response, which is that opt-in selection (up to 8
   * markets per sport within 48 hours, most graded holders first, recomputed every refresh),
   * including a market a default place also evaluates; it never appears on a default response.
   */
  admittedBy: AdmittedBy;
  /** Always true. This row must not be routed to an order executor. @default true */
  observationOnly?: true;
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
  piledOutcomeIndex: PiledOutcomeIndex;
  /**
   * Aggregate piled-side market midpoint recorded at observed_at. This is an observation price
   * mark, not a wallet entry cost.
   */
  backedPrice: number;
  /** Piled-side graded-holder dollar concentration. */
  sharpPct: number;
  /** Raw graded-holder USD on the piled outcome. */
  backedSharpUsd: number;
  sCount: number;
  aCount: number;
  bCount: number;
  /** Piled-side S/A/B holder count. */
  gradedHolders: number;
  topGrade: TopGrade;
  /**
   * Canonical signed holder-pile score. Deprecated (#16310): `side_share` is the canonical spelling
   * and carries the same value; this key stays on the wire.
   *
   * @deprecated
   */
  smartScore: number;
  /** Cumulative provider taker volume in shares, not cash or dollars. */
  volume: number;
  /**
   * Recorded conviction score; higher values indicate stronger conviction.
   *
   * @deprecated
   */
  convictionScore: number;
  /** Whether the provider holder page came from the shared cache or a live provider read. */
  providerReadSource: ProviderReadSource;
  /**
   * True only when the provider page read for each outcome token listed every holder of that token.
   * Observation collection reads one 100-row page per token; a token with more holders stays
   * incomplete. False means holder counts and dollar totals measure the observed positive-holder
   * subset. sharp_pct describes that observed subset and is not a lower bound on the
   * full-population percentage. Incomplete scans cannot satisfy a future capital-promotion gate.
   */
  holderScanComplete: boolean;
  /**
   * Proven provider holder observation time. A warm cache hit uses only the original provider
   * completion time from its companion metadata, never cache-read time. A wider_holder or
   * emerging_pile row whose holder read did not finish or failed in the current pass may reuse that
   * market's last pregame holder page for up to 15 minutes; an in_play row may reuse its last
   * in-play page, read after the provider reported the game live and never before that market's own
   * kickoff, for up to 10 minutes. Both ages are counted when the snapshot is computed. Either
   * reuse carries that page's original time here and provider_read_source cached. A pregame market
   * more than an hour before kickoff reuses its last page the same way until that page is 10
   * minutes old, and only then is read again. Once that market's own kickoff has passed, an in_play
   * row with provider_read_source cached, a warm hit or a reuse, never carries a page read before
   * it. Null, malformed, future, or stale holder time fails in-play closed.
   */
  holderSnapshotAt: Date | null;
  /**
   * Truthful state of the directional read, which classifies each graded holder by its fresh synced
   * legs across the game's markets and, when holder_scan_complete is true, by Polymarket's
   * currentValue on both outcomes of this market. A wider_holder row can remain emitted with
   * unavailable and terminal wider_holder_emitted; in_play fails closed instead and terminates as
   * in_play_directional_unavailable.
   */
  directionalStatus: DirectionalStatus;
  oneWayHolderCount: number | null;
  hedgedHolderCount: number | null;
  oneWayGradedUsd: number | null;
  directionalConfidence: number | null;
  /** Recorded side ordering score; higher values sort first. */
  directionalRankScore: number;
  /** 1-based rank within this observation cohort and snapshot. */
  rank: number;
  /**
   * Required nullable frozen metadata context. Null only during the legacy-generation transition;
   * selected reads require sidecar readiness and fail closed with 503 instead.
   */
  marketContext: EdgeHunterMarketContext | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterObservationProperties: s.Shape<EdgeHunterObservation> = {
  side: s.nullable(s.string()),
  backingScore: s.float64(),
  sideShare: s.float64(),
  conditionId: s.string(),
  tokenId: s.string(),
  category: categorySchema,
  rawCategory: s.nullable(s.string()),
  title: s.string(),
  eventSlug: s.nullable(s.string()),
  eventId: s.nullable(s.string()),
  parentEventId: s.nullable(s.string()),
  gameStartTime: s.dateTime(),
  observedAt: s.dateTime(),
  cohort: cohortSchema,
  admittedBy: admittedBySchema,
  observationOnly: s.defaulted(s.literal(true), true),
  piledSide: s.nullable(s.string()),
  piledOutcomeIndex: piledOutcomeIndexSchema,
  backedPrice: s.float64(),
  sharpPct: s.float64(),
  backedSharpUsd: s.float64(),
  sCount: s.int(),
  aCount: s.int(),
  bCount: s.int(),
  gradedHolders: s.int(),
  topGrade: topGradeSchema,
  smartScore: s.float64(),
  volume: s.float64(),
  convictionScore: s.float64(),
  providerReadSource: providerReadSourceSchema,
  holderScanComplete: s.boolean(),
  holderSnapshotAt: s.nullable(s.dateTime()),
  directionalStatus: directionalStatusSchema,
  oneWayHolderCount: s.nullable(s.int()),
  hedgedHolderCount: s.nullable(s.int()),
  oneWayGradedUsd: s.nullable(s.float64()),
  directionalConfidence: s.nullable(s.float64()),
  directionalRankScore: s.float64(),
  rank: s.int(),
  marketContext: s.nullable(s.lazy(() => edgeHunterMarketContextSchema)),
  _keysMap: {
    backingScore: "backing_score",
    sideShare: "side_share",
    conditionId: "condition_id",
    tokenId: "token_id",
    rawCategory: "raw_category",
    eventSlug: "event_slug",
    eventId: "event_id",
    parentEventId: "parent_event_id",
    gameStartTime: "game_start_time",
    observedAt: "observed_at",
    admittedBy: "admitted_by",
    observationOnly: "observation_only",
    piledSide: "piled_side",
    piledOutcomeIndex: "piled_outcome_index",
    backedPrice: "backed_price",
    sharpPct: "sharp_pct",
    backedSharpUsd: "backed_sharp_usd",
    sCount: "s_count",
    aCount: "a_count",
    bCount: "b_count",
    gradedHolders: "graded_holders",
    topGrade: "top_grade",
    smartScore: "smart_score",
    convictionScore: "conviction_score",
    providerReadSource: "provider_read_source",
    holderScanComplete: "holder_scan_complete",
    holderSnapshotAt: "holder_snapshot_at",
    directionalStatus: "directional_status",
    oneWayHolderCount: "one_way_holder_count",
    hedgedHolderCount: "hedged_holder_count",
    oneWayGradedUsd: "one_way_graded_usd",
    directionalConfidence: "directional_confidence",
    directionalRankScore: "directional_rank_score",
    marketContext: "market_context",
  },
};

export const edgeHunterObservationInternalSchema: Schema<EdgeHunterObservation> =
  s.object<EdgeHunterObservation>(edgeHunterObservationProperties, { additionalProperties: s.json() });

export const edgeHunterObservationSchema: Schema<EdgeHunterObservation> = s.lazySchema(() =>
  s.object<EdgeHunterObservation>(
    {
      ...edgeHunterObservationProperties,
      backingScore: s.float64().check(s.gte(0)),
      sideShare: s.float64().check(s.gte(-1), s.lte(1)),
      backedPrice: s.float64().check(s.gte(0), s.lte(1)),
      sharpPct: s.float64().check(s.gte(0), s.lte(1)),
      backedSharpUsd: s.float64().check(s.gte(0)),
      sCount: s.int().check(s.gte(0)),
      aCount: s.int().check(s.gte(0)),
      bCount: s.int().check(s.gte(0)),
      gradedHolders: s.int().check(s.gte(1)),
      smartScore: s.float64().check(s.gte(-1), s.lte(1)),
      volume: s.float64().check(s.gt(0)),
      convictionScore: s.float64().check(s.gte(0)),
      oneWayHolderCount: s.nullable(s.int().check(s.gte(0))),
      hedgedHolderCount: s.nullable(s.int().check(s.gte(0))),
      oneWayGradedUsd: s.nullable(s.float64().check(s.gte(0))),
      directionalConfidence: s.nullable(s.float64().check(s.gte(0), s.lte(1))),
      directionalRankScore: s.float64().check(s.gte(0)),
      rank: s.int().check(s.gte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
