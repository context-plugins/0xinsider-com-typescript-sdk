import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { tourTennisRankingSchema, type TourTennisRanking } from "./tour-tennis-ranking.js";

/**
 * A provider-reported ATP/WTA singles rank with independent retrieval and expiry clocks. API-Tennis
 * provides no ranking publication date. Retrieval time does not establish when the tour published
 * the ranking.
 */
export type TennisRanking = {
  /** Provider-reported singles rank. */
  rank: number;
  /** The player ranking tour. */
  tour: TourTennisRanking;
  /** The standings provider. @default "api_tennis" */
  source?: "api_tennis";
  /** Successful snapshot retrieval time in UTC, not ranking publication date. */
  observedAt: Date;
  /**
   * UTC deadline after which clients must hide this rank, including when an older game or pick
   * response remains cached.
   */
  expiresAt: Date;
};

const tennisRankingProperties: s.Shape<TennisRanking> = {
  rank: s.int(),
  tour: tourTennisRankingSchema,
  source: s.defaulted(s.literal("api_tennis"), "api_tennis"),
  observedAt: s.dateTime(),
  expiresAt: s.dateTime(),
  _keysMap: {
    observedAt: "observed_at",
    expiresAt: "expires_at",
  },
};

export const tennisRankingInternalSchema: Schema<TennisRanking> =
  s.object<TennisRanking>(tennisRankingProperties);

export const tennisRankingSchema: Schema<TennisRanking> = s.lazySchema(() =>
  s.object<TennisRanking>({
    ...tennisRankingProperties,
    rank: s.int().check(s.gte(1), s.lte(4294967295)),
  }),
);
