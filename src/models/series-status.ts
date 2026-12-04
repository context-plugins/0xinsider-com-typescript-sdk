import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `ready` when the series is served; an empty one is a wallet with no sports or esports day, or one
 * that traded no sports or esports market (#30589, #30657) or trades only combos (#30637).
 * `pending` when the wallet's sports and esports record does not carry the daily series yet: every
 * section is empty, realized is null, and the empty sections never mean zero. Retry later.
 */
export const SeriesStatus = {
  Ready: "ready",
  Pending: "pending",
} as const;
export type SeriesStatus = (typeof SeriesStatus)[keyof typeof SeriesStatus] | (string & {});

export const seriesStatusSchema: EnumSchema<SeriesStatus> = s.enumOf<SeriesStatus>(SeriesStatus);
