import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Why `category_win_rate` is present or absent on a `display_holders` entry: `measured` (rate
 * present), `not_enough_data` (the wallet is below the resolved-market floor of 5 in the category),
 * or `unavailable` (the annotation read failed; retry later). Absent entirely on `holders` entries,
 * legacy rows, and payloads predating the field -- absence means the roster was never annotated,
 * not a small sample.
 */
export const CategoryWinRateStatus0XinsiderComPickOfTheDayApi = {
  Measured: "measured",
  NotEnoughData: "not_enough_data",
  Unavailable: "unavailable",
} as const;
export type CategoryWinRateStatus0XinsiderComPickOfTheDayApi =
  | (typeof CategoryWinRateStatus0XinsiderComPickOfTheDayApi)[keyof typeof CategoryWinRateStatus0XinsiderComPickOfTheDayApi]
  | (string & {});

export const categoryWinRateStatus0XinsiderComPickOfTheDayApiSchema: EnumSchema<CategoryWinRateStatus0XinsiderComPickOfTheDayApi> =
  s.enumOf<CategoryWinRateStatus0XinsiderComPickOfTheDayApi>(
    CategoryWinRateStatus0XinsiderComPickOfTheDayApi,
  );
