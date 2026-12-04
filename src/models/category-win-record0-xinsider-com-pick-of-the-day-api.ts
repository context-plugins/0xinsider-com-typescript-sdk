import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The two counts `category_win_rate` is the ratio of, read from the same row: `wins / decided`
 * equals the rate. Counts every resolved Polymarket market the wallet traded in the pick's
 * canonical category (or in its game or league, when `category_win_rate_game` is present), at any
 * position size; the counts are rebuilt daily. Present only with `category_win_rate_status` =
 * `measured`; absent otherwise and on payloads predating the field.
 */
export type CategoryWinRecord0XinsiderComPickOfTheDayApi = {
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

const categoryWinRecord0XinsiderComPickOfTheDayApiProperties: s.Shape<CategoryWinRecord0XinsiderComPickOfTheDayApi> =
  {
    wins: s.int(),
    decided: s.int(),
  };

export const categoryWinRecord0XinsiderComPickOfTheDayApiInternalSchema: Schema<CategoryWinRecord0XinsiderComPickOfTheDayApi> =
  s.object<CategoryWinRecord0XinsiderComPickOfTheDayApi>(
    categoryWinRecord0XinsiderComPickOfTheDayApiProperties,
    { additionalProperties: s.json() },
  );

export const categoryWinRecord0XinsiderComPickOfTheDayApiSchema: Schema<CategoryWinRecord0XinsiderComPickOfTheDayApi> =
  s.lazySchema(() =>
    s.object<CategoryWinRecord0XinsiderComPickOfTheDayApi>(
      {
        ...categoryWinRecord0XinsiderComPickOfTheDayApiProperties,
        wins: s.int().check(s.gte(0)),
        decided: s.int().check(s.gte(0)),
      },
      { additionalProperties: s.json() },
    ),
  );
