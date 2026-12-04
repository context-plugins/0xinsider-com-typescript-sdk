import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Ranking evidence provenance for Edge Hunter signals collections. The default board carries this
 * clock/provenance in data.ranking_source and omits this optional meta field.
 */
export const RankingSource = {
  Live: "live",
  DbOnly: "db_only",
} as const;
export type RankingSource = (typeof RankingSource)[keyof typeof RankingSource] | (string & {});

export const rankingSourceSchema: EnumSchema<RankingSource> = s.enumOf<RankingSource>(RankingSource);
