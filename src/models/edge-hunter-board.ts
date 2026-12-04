import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  directionalSourceEdgeHunterBoardSchema,
  type DirectionalSourceEdgeHunterBoard,
} from "./directional-source-edge-hunter-board.js";
import { edgeHunterRowInternalSchema, edgeHunterRowSchema, type EdgeHunterRow } from "./edge-hunter-row.js";
import {
  MinGrade0XinsiderComMarketsApi,
  minGrade0XinsiderComMarketsApiSchema,
} from "./min-grade0-xinsider-com-markets-api.js";
import {
  rankingSourceEdgeHunterBoardSchema,
  type RankingSourceEdgeHunterBoard,
} from "./ranking-source-edge-hunter-board.js";

/**
 * The full Max-only Edge Hunter board. Defaults cover all sports and esports with B grade floor,
 * 48-hour horizon and at most 30 rows; common selections, legacy category, min_grade and limit
 * narrow that projection. No pagination or ETag. Rows add frozen market_context discovery metadata.
 */
export type EdgeHunterBoard = {
  /** When the ranked snapshot was computed. Date current quotes with their own ts values. */
  asOf: Date;
  horizonHours: number;
  /**
   * Requested holder-presence grade floor, S/A/B. A holder at that grade or better admits the row;
   * other holders remain visible.
   *
   * @default MinGrade0XinsiderComMarketsApi.B
   */
  minGrade?: MinGrade0XinsiderComMarketsApi;
  /** live uses the current graded holder pile; db_only is a weaker stored-data fallback. */
  rankingSource: RankingSourceEdgeHunterBoard;
  /** degraded means directional enrichment was unavailable. */
  directionalSource: DirectionalSourceEdgeHunterBoard;
  cachedAgeSeconds: number | null;
  /** @default "max" */
  viewer?: "max";
  /** Always null: Edge Hunter has no free signal slot. */
  freeRank: number | null;
  /**
   * Ranked rows after normalized selections and grade filtering, before the view-specific limit
   * cap.
   */
  total: number;
  rows: EdgeHunterRow[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterBoardProperties: s.Shape<EdgeHunterBoard> = {
  asOf: s.dateTime(),
  horizonHours: s.int(),
  minGrade: s.defaulted(minGrade0XinsiderComMarketsApiSchema, MinGrade0XinsiderComMarketsApi.B),
  rankingSource: rankingSourceEdgeHunterBoardSchema,
  directionalSource: directionalSourceEdgeHunterBoardSchema,
  cachedAgeSeconds: s.nullable(s.int()),
  viewer: s.defaulted(s.literal("max"), "max"),
  freeRank: s.nullable(s.int()),
  total: s.int(),
  rows: s.array(s.lazy(() => edgeHunterRowInternalSchema)),
  _keysMap: {
    asOf: "as_of",
    horizonHours: "horizon_hours",
    minGrade: "min_grade",
    rankingSource: "ranking_source",
    directionalSource: "directional_source",
    cachedAgeSeconds: "cached_age_seconds",
    freeRank: "free_rank",
  },
};

export const edgeHunterBoardInternalSchema: Schema<EdgeHunterBoard> = s.object<EdgeHunterBoard>(
  edgeHunterBoardProperties,
  { additionalProperties: s.json() },
);

export const edgeHunterBoardSchema: Schema<EdgeHunterBoard> = s.lazySchema(() =>
  s.object<EdgeHunterBoard>(
    {
      ...edgeHunterBoardProperties,
      horizonHours: s.int().check(s.gte(1), s.lte(48)),
      cachedAgeSeconds: s.nullable(s.int().check(s.gte(0))),
      total: s.int().check(s.gte(0)),
      rows: s.array(s.lazy(() => edgeHunterRowSchema)).check(s.maxLength(30)),
    },
    { additionalProperties: s.json() },
  ),
);
