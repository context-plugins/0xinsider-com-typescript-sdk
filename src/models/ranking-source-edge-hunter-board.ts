import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** live uses the current graded holder pile; db_only is a weaker stored-data fallback. */
export const RankingSourceEdgeHunterBoard = {
  Live: "live",
  DbOnly: "db_only",
} as const;
export type RankingSourceEdgeHunterBoard =
  | (typeof RankingSourceEdgeHunterBoard)[keyof typeof RankingSourceEdgeHunterBoard]
  | (string & {});

export const rankingSourceEdgeHunterBoardSchema: EnumSchema<RankingSourceEdgeHunterBoard> =
  s.enumOf<RankingSourceEdgeHunterBoard>(RankingSourceEdgeHunterBoard);
