import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  edgeHunterCategorySkillEdgeHunterSignalInternalSchema,
  edgeHunterCategorySkillEdgeHunterSignalSchema,
  type EdgeHunterCategorySkillEdgeHunterSignal,
} from "./edge-hunter-category-skill-edge-hunter-signal.js";
import { edgeHunterPriceSchema, type EdgeHunterPrice } from "./edge-hunter-price.js";
import {
  piledOutcomeIndexEdgeHunterSignalSchema,
  type PiledOutcomeIndexEdgeHunterSignal,
} from "./piled-outcome-index-edge-hunter-signal.js";
import { topGradeSchema, type TopGrade } from "./top-grade.js";

/**
 * Backed-side analytics, token identity, frozen ranked_at and aggregate category evidence from the
 * ranked snapshot, plus a separately dated current quote. Scores rank attention; they are not
 * probabilities or order instructions.
 */
export type EdgeHunterSignal = {
  piledSide: string | null;
  piledOutcomeIndex: PiledOutcomeIndexEdgeHunterSignal;
  /** Fraction of graded money on the backed side, not a percentage from 0 to 100. */
  sharpPct: number | null;
  backedSharpUsd: number;
  sCount: number;
  aCount: number;
  bCount: number;
  gradedHolders: number;
  topGrade: TopGrade | null;
  smartScore: number | null;
  netSide: string | null;
  convictionScore: number;
  oneWayHolderCount: number | null;
  hedgedHolderCount: number | null;
  oneWayGradedUsd: number | null;
  directionalConfidence: number | null;
  directionalRankScore: number;
  currentPrice: EdgeHunterPrice | null;
  /**
   * Frozen provider CLOB token ID for the backed outcome. Null when unavailable; matches
   * outcomes[piled_outcome_index].token_id when the shared provider context is available.
   */
  tokenId: string | null;
  /**
   * UTC computation time copied from this ranked row's frozen signal_created_at. It dates the
   * ranking, not the separately observed quote, metadata writer, or wallet entry.
   */
  rankedAt: Date;
  /**
   * Existing aggregate category evidence copied from the same ranked snapshot. Read its status,
   * coverage and own clocks; it never changes admission or ordering and is not a predicted return.
   */
  categorySkill: EdgeHunterCategorySkillEdgeHunterSignal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterSignalProperties: s.Shape<EdgeHunterSignal> = {
  piledSide: s.nullable(s.string()),
  piledOutcomeIndex: piledOutcomeIndexEdgeHunterSignalSchema,
  sharpPct: s.nullable(s.float64()),
  backedSharpUsd: s.float64(),
  sCount: s.int(),
  aCount: s.int(),
  bCount: s.int(),
  gradedHolders: s.int(),
  topGrade: s.nullable(s.lazy(() => topGradeSchema)),
  smartScore: s.nullable(s.float64()),
  netSide: s.nullable(s.string()),
  convictionScore: s.float64(),
  oneWayHolderCount: s.nullable(s.int()),
  hedgedHolderCount: s.nullable(s.int()),
  oneWayGradedUsd: s.nullable(s.float64()),
  directionalConfidence: s.nullable(s.float64()),
  directionalRankScore: s.float64(),
  currentPrice: s.nullable(s.lazy(() => edgeHunterPriceSchema)),
  tokenId: s.nullable(s.string()),
  rankedAt: s.dateTime(),
  categorySkill: edgeHunterCategorySkillEdgeHunterSignalInternalSchema,
  _keysMap: {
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
    currentPrice: "current_price",
    tokenId: "token_id",
    rankedAt: "ranked_at",
    categorySkill: "category_skill",
  },
};

export const edgeHunterSignalInternalSchema: Schema<EdgeHunterSignal> = s.object<EdgeHunterSignal>(
  edgeHunterSignalProperties,
  { additionalProperties: s.json() },
);

export const edgeHunterSignalSchema: Schema<EdgeHunterSignal> = s.lazySchema(() =>
  s.object<EdgeHunterSignal>(
    {
      ...edgeHunterSignalProperties,
      sharpPct: s.nullable(s.float64().check(s.gte(0), s.lte(1))),
      categorySkill: edgeHunterCategorySkillEdgeHunterSignalSchema,
    },
    { additionalProperties: s.json() },
  ),
);
