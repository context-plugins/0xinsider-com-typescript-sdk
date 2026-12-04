import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { traderCategoryRecordSchema, type TraderCategoryRecord } from "./trader-category-record.js";

export type TraderCategoryRecords = {
  /** Prefixed trader id (trd_<wallet>). */
  id: string;
  /** Resolved wallet address, lowercased. */
  address: string;
  /**
   * Which sample the counts come from: every settled market in the category, at any position size.
   * category_strengths on the trader endpoint reads the floored calibration sample instead, so the
   * two differ in both directions: measured on production 2026-09-22 over the 122,497
   * wallet-category pairs with at least 20 decided markets on both bases, the floored rate was
   * higher in 56.5% of pairs and lower in 34.5%, median +0.6 points, p10 -4.6, p90 +9.8, with 14.0%
   * of pairs 10 points apart or more. Neither corrects the other.
   *
   * @default "settled_markets_all_sizes"
   */
  basis?: "settled_markets_all_sizes";
  /**
   * Decided markets a category needs before win_rate is served. Published so a caller can apply its
   * own sample rule to the raw counts.
   */
  minDecidedForWinRate: number;
  /**
   * When the served records were last rebuilt (RFC3339, Z): the newest stamp among every row
   * served, game rows included, which the daily rebuild writes in one transaction. Null when the
   * wallet has no record at all.
   */
  computedAt: Date | null;
  /**
   * One entry per canonical category with at least one decided market, ordered by decided
   * descending then category. A category with no decided market is omitted. The Esports entry
   * carries its per-game records in games.
   */
  records: TraderCategoryRecord[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderCategoryRecordsSchema: Schema<TraderCategoryRecords> = s.object<TraderCategoryRecords>(
  {
    id: s.string(),
    address: s.string(),
    basis: s.defaulted(s.literal("settled_markets_all_sizes"), "settled_markets_all_sizes"),
    minDecidedForWinRate: s.int(),
    computedAt: s.nullable(s.dateTime()),
    records: s.array(s.lazy(() => traderCategoryRecordSchema)),
    _keysMap: {
      minDecidedForWinRate: "min_decided_for_win_rate",
      computedAt: "computed_at",
    },
  },
  { additionalProperties: s.json() },
);
