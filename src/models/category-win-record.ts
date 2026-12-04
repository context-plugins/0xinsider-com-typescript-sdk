import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The two counts `category_win_rate` is the ratio of, from the same row: `wins / decided` equals
 * the rate. Every resolved Polymarket market the wallet traded in the market's canonical category,
 * at any position size, rebuilt daily. Present only with `category_win_rate_status` = `measured`.
 */
export type CategoryWinRecord = {
  /** Resolved markets in the category that this wallet closed with a profit. */
  wins: number;
  /**
   * Resolved markets in the category that this wallet closed with a profit or a loss. A market
   * resolved at zero realized P&L is in neither count.
   */
  decided: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const categoryWinRecordProperties: s.Shape<CategoryWinRecord> = {
  wins: s.int(),
  decided: s.int(),
};

export const categoryWinRecordInternalSchema: Schema<CategoryWinRecord> = s.object<CategoryWinRecord>(
  categoryWinRecordProperties,
  { additionalProperties: s.json() },
);

export const categoryWinRecordSchema: Schema<CategoryWinRecord> = s.lazySchema(() =>
  s.object<CategoryWinRecord>(
    {
      ...categoryWinRecordProperties,
      wins: s.int().check(s.gte(0)),
      decided: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
