import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Why `category_win_rate` is present or absent: `measured` (rate present), `not_enough_data` (under
 * the floor of 5 decided markets in the category), or `unavailable` (the market has no canonical
 * category, or the read failed; retry later). Always present on this route.
 */
export const CategoryWinRateStatus = {
  Measured: "measured",
  NotEnoughData: "not_enough_data",
  Unavailable: "unavailable",
} as const;
export type CategoryWinRateStatus =
  | (typeof CategoryWinRateStatus)[keyof typeof CategoryWinRateStatus]
  | (string & {});

export const categoryWinRateStatusSchema: EnumSchema<CategoryWinRateStatus> =
  s.enumOf<CategoryWinRateStatus>(CategoryWinRateStatus);
