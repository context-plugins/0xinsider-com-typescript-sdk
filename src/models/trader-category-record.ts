import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusTraderCategoryRecordSchema,
  type StatusTraderCategoryRecord,
} from "./status-trader-category-record.js";
import { traderEsportsGameRecordSchema, type TraderEsportsGameRecord } from "./trader-esports-game-record.js";

export type TraderCategoryRecord = {
  /**
   * Canonical category bucket, for example Soccer, Esports, Tennis. Esports is one bucket, and the
   * Esports record carries its per-game records in games.
   */
  category: string;
  /** Markets in this category the wallet closed with a profit. */
  wins: number;
  /**
   * Markets it closed with a profit or a loss. A market that resolved at exactly zero P&L is in
   * neither count, so this is not the wallet's market count in the category.
   */
  decided: number;
  /** wins / decided in [0,1], truncated to four decimals. Null when status is not_enough_data. */
  winRate: number | null;
  /**
   * measured: decided cleared min_decided_for_win_rate and win_rate carries the rate.
   * not_enough_data: the counts are real but the sample is under the floor, so no percent is
   * published. A failed read is an error response, never a status value.
   */
  status: StatusTraderCategoryRecord;
  /**
   * The wallet's record per esports title, busiest first. Present only on the Esports record, and
   * only when the wallet has a settled market in at least one title; absent on every other category
   * and on an Esports record whose markets are all in series that are not games (skin-price
   * indices, streamer props) or carry no series. Absent means no per-game record, the same rule as
   * an absent category. Each entry's decided is a subset of the Esports record's, read in the same
   * statement from the same daily rebuild.
   */
  games?: TraderEsportsGameRecord[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderCategoryRecordSchema: Schema<TraderCategoryRecord> = s.object<TraderCategoryRecord>(
  {
    category: s.string(),
    wins: s.int(),
    decided: s.int(),
    winRate: s.nullable(s.float64()),
    status: statusTraderCategoryRecordSchema,
    games: s.optional(s.array(s.lazy(() => traderEsportsGameRecordSchema))),
    _keysMap: {
      winRate: "win_rate",
    },
  },
  { additionalProperties: s.json() },
);
