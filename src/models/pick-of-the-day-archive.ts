import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pickOfTheDayArchiveDayInternalSchema,
  pickOfTheDayArchiveDaySchema,
  type PickOfTheDayArchiveDay,
} from "./pick-of-the-day-archive-day.js";
import {
  pickOfTheDayArchiveEntryInternalSchema,
  pickOfTheDayArchiveEntrySchema,
  type PickOfTheDayArchiveEntry,
} from "./pick-of-the-day-archive-entry.js";
import { pickOfTheDayHitRateSchema, type PickOfTheDayHitRate } from "./pick-of-the-day-hit-rate.js";

export type PickOfTheDayArchive = {
  /**
   * Published Pick of the Day selections that have not been withdrawn, newest first by pick_date
   * and then pick_rank within each product day. Withdrawn rows stay excluded after settlement.
   */
  picks: PickOfTheDayArchiveEntry[];
  /**
   * One entry per product day that has a published pick included in the archive, newest first, in
   * the same order as picks. Each carries that day's net units, accumulated in the same backend
   * pass and behind the same visibility gate as hit_rate.unit_score, so both cover the same
   * population of picks. Re-adding the day totals reproduces hit_rate.unit_score to display
   * precision rather than bit-for-bit, since that re-associates the floating-point sum.
   */
  days: PickOfTheDayArchiveDay[];
  hitRate: PickOfTheDayHitRate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pickOfTheDayArchiveProperties: s.Shape<PickOfTheDayArchive> = {
  picks: s.array(s.lazy(() => pickOfTheDayArchiveEntryInternalSchema)),
  days: s.array(s.lazy(() => pickOfTheDayArchiveDayInternalSchema)),
  hitRate: pickOfTheDayHitRateSchema,
  _keysMap: {
    hitRate: "hit_rate",
  },
};

export const pickOfTheDayArchiveInternalSchema: Schema<PickOfTheDayArchive> = s.object<PickOfTheDayArchive>(
  pickOfTheDayArchiveProperties,
  { additionalProperties: s.json() },
);

export const pickOfTheDayArchiveSchema: Schema<PickOfTheDayArchive> = s.lazySchema(() =>
  s.object<PickOfTheDayArchive>(
    {
      ...pickOfTheDayArchiveProperties,
      picks: s.array(s.lazy(() => pickOfTheDayArchiveEntrySchema)),
      days: s.array(s.lazy(() => pickOfTheDayArchiveDaySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
